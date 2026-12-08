#!/usr/bin/env bash
set -euo pipefail
export PATH="$HOME/.local/bin:$PATH"

# Aesthetic Atlas Resilient Colab GPU Batch Runner
# Features: incremental 80-style chunk streaming, retry wrappers, detached VM execution, mandatory teardown
# Usage (from WSL):
#   bash /mnt/d/project/审美/scripts/run_colab_batch.sh all L4
#   bash /mnt/d/project/审美/scripts/run_colab_batch.sh flagship T4

MODE="${1:-all}"
GPU="${2:-L4}"
LIMIT="${3:-0}"
CHUNK_SIZE="${4:-80}"
ROOT="/mnt/d/project/审美"
SESSION="atlas_${MODE}_$(date +%H%M%S)"

retry_to() {
  local sec=$1; shift
  local max_attempts=$1; shift
  local attempt=1
  while true; do
    if timeout -k 5 "$sec" "$@"; then return 0; fi
    if (( attempt >= max_attempts )); then
      echo "[ERROR] Failed after $max_attempts attempts: $*"
      return 1
    fi
    echo "[RETRY $attempt/$max_attempts] Waiting 5s..."
    sleep 5
    attempt=$((attempt + 1))
  done
}

cleanup() {
  echo ""
  echo "=== MANDATORY COLAB TEARDOWN ($SESSION) ==="
  retry_to 45 4 colab stop -s "$SESSION" || true
  retry_to 45 3 colab sessions || true
}
trap cleanup EXIT

echo "[1/6] Refreshing local catalog manifest..."
python3 "$ROOT/scripts/build_catalog.py"

echo "[2/6] Provisioning Colab GPU (preferred: $GPU) session: $SESSION..."
ALLOCATED=""
for CAND in "$GPU" L4 A100 T4 G4; do
  if [ -n "$ALLOCATED" ]; then break; fi
  echo "[INFO] Trying Colab GPU: $CAND..."
  if timeout -k 5 150 colab new -s "$SESSION" --gpu "$CAND"; then
    ALLOCATED="$CAND"
    GPU="$CAND"
    echo "[OK] Allocated GPU: $GPU"
  fi
done
if [ -z "$ALLOCATED" ]; then
  echo "[ERROR] No Colab GPU tier is currently available."
  exit 1
fi

echo "[3/6] Installing/verifying Python packages on Colab VM (with retry)..."
retry_to 180 4 colab install -s "$SESSION" diffusers transformers accelerate sentencepiece protobuf pillow

echo "[4/6] Uploading manifest & generator script..."
retry_to 60 4 colab upload -s "$SESSION" "$ROOT/scripts/batch_prompts.json" /content/batch_prompts.json
retry_to 60 4 colab upload -s "$SESSION" "$ROOT/scripts/colab_generate_batch.py" /content/colab_generate_batch.py

echo "[5/6] Launching detached GPU batch job (chunk_size=$CHUNK_SIZE, immune to websocket drops)..."
retry_to 60 4 bash -c "cat <<'PYEOF' | colab exec -s '$SESSION'
import subprocess, sys, os
os.makedirs('/content/out_atlas/styles', exist_ok=True)
os.makedirs('/content/out_atlas/depth', exist_ok=True)
for f in ['/content/batch.rc', '/content/batch.log']:
    if os.path.exists(f):
        os.remove(f)
cmd = (
    f'{sys.executable} -u /content/colab_generate_batch.py '
    f'--manifest /content/batch_prompts.json '
    f'--mode $MODE --engine sdxl --steps 8 --chunk-size $CHUNK_SIZE '
    f'--out-dir /content/out_atlas --limit $LIMIT '
    f'> /content/batch.log 2>&1; echo \$? > /content/batch.rc'
)
subprocess.Popen(['bash', '-lc', cmd], start_new_session=True)
print('DETACHED_LAUNCH_OK')
PYEOF"

mkdir -p "$ROOT/public/images/styles" "$ROOT/public/images/depth"
DOWNLOADED_CHUNKS=""

sync_ready_chunks() {
  local ready_list
  ready_list=$(timeout -k 5 45 bash -c "cat <<'PYEOF' | colab exec -s '$SESSION'
from pathlib import Path
for p in sorted(Path('/content/out_atlas').glob('chunk_*.ready')):
    print(p.stem)
PYEOF" 2>/dev/null || true)

  for chunk_name in $ready_list; do
    [[ "$chunk_name" == chunk_* ]] || continue
    if echo " $DOWNLOADED_CHUNKS " | grep -q " $chunk_name "; then
      continue
    fi
    local tmp_tar="/tmp/atlas_${chunk_name}.tar.gz"
    rm -f "$tmp_tar"
    echo "[SYNC] Downloading ready checkpoint ${chunk_name}.tar.gz..."
    if retry_to 240 4 colab download -s "$SESSION" "/content/out_atlas/${chunk_name}.tar.gz" "$tmp_tar"; then
      tar -xzf "$tmp_tar" -C "$ROOT/public/images/"
      rm -f "$tmp_tar"
      DOWNLOADED_CHUNKS="$DOWNLOADED_CHUNKS $chunk_name"
      echo "[SYNC] Unpacked ${chunk_name} & refreshing catalog..."
      python3 "$ROOT/scripts/build_catalog.py"
    else
      echo "[WARN] Failed to download ${chunk_name} on this pass; will retry next poll."
    fi
  done
}

echo "[INFO] Streaming progress & downloading chunks incrementally every 25s..."
START_TS=$(date +%s)
while true; do
  sleep 25
  STATUS_OUT=$(timeout -k 5 45 bash -c "cat <<'PYEOF' | colab exec -s '$SESSION'
from pathlib import Path
rc_file = Path('/content/batch.rc')
log_file = Path('/content/batch.log')
tail = ''
if log_file.exists():
    lines = log_file.read_text(errors='ignore').splitlines()
    tail = '\n'.join(lines[-5:])
if rc_file.exists():
    print('STATE:DONE:' + rc_file.read_text().strip())
else:
    print('STATE:RUNNING')
print(tail)
PYEOF" 2>&1 || echo "STATE:POLL_RETRY")

  echo "--- $(date +%H:%M:%S) ---"
  echo "$STATUS_OUT" | tail -n 6

  sync_ready_chunks

  if echo "$STATUS_OUT" | grep -q "STATE:DONE:0"; then
    echo "[OK] Remote GPU batch finished with exit code 0!"
    sync_ready_chunks
    break
  elif echo "$STATUS_OUT" | grep -q "STATE:DONE:"; then
    echo "[ERROR] Remote GPU batch failed! Full tail:"
    timeout -k 5 45 bash -c "echo 'from pathlib import Path; print(Path(\"/content/batch.log\").read_text(errors=\"ignore\")[-3000:])' | colab exec -s '$SESSION'" || true
    exit 1
  fi

  NOW_TS=$(date +%s)
  if (( NOW_TS - START_TS > 5400 )); then
    echo "[ERROR] Exceeded 90m safety timeout."
    exit 1
  fi
done

echo "[6/6] Final catalog refresh & asset count check..."
python3 "$ROOT/scripts/build_catalog.py"
echo "=== FULL BATCH COMPLETE ==="
