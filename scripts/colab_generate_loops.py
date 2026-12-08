#!/usr/bin/env python3
"""
Optional Phase 3: Colab GPU Seamless AI Motion Loop Generator (LTX-Video I2V)
Upgrades flagship styles (30~50 styles) from static + 2.5D depth parallax to genuine 2.5s looping MP4 animations.
"""
from __future__ import annotations

import argparse
import gc
import json
import tarfile
import time
from pathlib import Path

import torch
from PIL import Image


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", required=True)
    parser.add_argument("--img-dir", required=True)
    parser.add_argument("--out-dir", default="/content/out_loops")
    parser.add_argument("--model", default="Lightricks/LTX-Video")
    parser.add_argument("--limit", type=int, default=30)
    args = parser.parse_args()

    from diffusers import LTXImageToVideoPipeline
    from diffusers.utils import export_to_video

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    img_dir = Path(args.img_dir)

    manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
    targets = [m for m in manifest if m.get("flagship")][: args.limit]

    print(f"[LTX-I2V] Loading {args.model}...", flush=True)
    pipe = LTXImageToVideoPipeline.from_pretrained(args.model, torch_dtype=torch.bfloat16)
    pipe.enable_model_cpu_offload()
    pipe.vae.enable_tiling()

    for idx, item in enumerate(targets, 1):
        sid = item["id"]
        src = img_dir / f"{sid}.jpg"
        if not src.exists():
            src = img_dir / f"{sid}.png"
        if not src.exists():
            continue

        out_mp4 = out_dir / f"{sid}.mp4"
        if out_mp4.exists():
            continue

        t0 = time.time()
        init_img = Image.open(src).convert("RGB").resize((768, 576), Image.LANCZOS)
        gen = torch.Generator(device="cpu").manual_seed(42)
        frames = pipe(
            image=init_img,
            prompt=item["videoPrompt"],
            negative_prompt="worst quality, morphing, jitter, text, watermark, sudden scene cut",
            width=768,
            height=576,
            num_frames=49,  # ~2 seconds @ 24fps
            num_inference_steps=28,
            generator=gen,
        ).frames[0]
        export_to_video(frames, str(out_mp4), fps=24)
        print(f"  [{idx}/{len(targets)}] {sid}.mp4 -> {time.time() - t0:.1f}s", flush=True)

    del pipe
    gc.collect()
    torch.cuda.empty_cache()

    archive = out_dir / "atlas_loops.tar.gz"
    with tarfile.open(archive, "w:gz") as tar:
        for mp4 in sorted(out_dir.glob("*.mp4")):
            tar.add(mp4, arcname=mp4.name)
    print(f"[DONE] Packed loops -> {archive}", flush=True)


if __name__ == "__main__":
    main()
