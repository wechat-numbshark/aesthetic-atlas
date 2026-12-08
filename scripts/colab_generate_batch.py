#!/usr/bin/env python3
"""
Colab GPU Batch Generator for Aesthetic Atlas (350+ Visual Styles)
Runs on Google Colab L4 / A100 / T4 / G4 GPU:
  1) Generates missing 1024x768 (4:3) benchmark artworks using DreamShaper-XL-v2-Turbo (fp16, 8 steps, cohesive style)
     or optional FLUX.1-schnell (--engine flux).
  2) Computes matching 2.5D depth maps using Depth-Anything-V2-Small (~0.08s/img) for real WebGL depth parallax.
  3) Streams incremental tar.gz checkpoints every --chunk-size styles (default 80) so progress is downloaded
     continuously with zero risk of lost work on long runs.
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


def load_image_pipeline(engine: str, model_id: str):
    gpu_name = torch.cuda.get_device_name(0)
    vram_gb = torch.cuda.get_device_properties(0).total_memory / (1024 ** 3)
    cc_major, _ = torch.cuda.get_device_capability(0)
    print(f"[GEN] GPU: {gpu_name} | VRAM: {vram_gb:.1f} GB | CC: {cc_major}.x", flush=True)

    t0 = time.time()
    use_flux = (engine == "flux") or (engine == "auto" and vram_gb >= 38 and cc_major >= 8)

    if use_flux:
        from diffusers import FluxPipeline

        print(f"[FLUX] Loading {model_id} (bf16)...", flush=True)
        pipe = FluxPipeline.from_pretrained(model_id, torch_dtype=torch.bfloat16)
        if vram_gb >= 38:
            pipe.to("cuda")
        else:
            pipe.enable_model_cpu_offload()
            pipe.vae.enable_slicing()
            pipe.vae.enable_tiling()
        mode_tag = "flux"
    else:
        from diffusers import AutoPipelineForText2Image, DPMSolverMultistepScheduler

        sdxl_id = "Lykon/dreamshaper-xl-v2-turbo"
        print(f"[SDXL] Loading {sdxl_id} (fp16) for fast cohesive 350-style rendering...", flush=True)
        pipe = AutoPipelineForText2Image.from_pretrained(
            sdxl_id, torch_dtype=torch.float16, variant="fp16"
        ).to("cuda")
        pipe.scheduler = DPMSolverMultistepScheduler.from_config(
            pipe.scheduler.config, use_karras_sigmas=True
        )
        if hasattr(pipe, "vae") and hasattr(pipe.vae, "enable_tiling"):
            pipe.vae.enable_tiling()
        pipe.set_progress_bar_config(disable=True)
        mode_tag = "sdxl"

    print(f"[GEN] Image pipeline ({mode_tag}) ready in {time.time() - t0:.1f}s.", flush=True)
    return pipe, mode_tag


def load_depth_pipeline():
    from transformers import pipeline as hf_pipeline

    t0 = time.time()
    print("[DEPTH] Loading Depth-Anything-V2-Small (~250MB VRAM)...", flush=True)
    depth_pipe = hf_pipeline(
        task="depth-estimation",
        model="depth-anything/Depth-Anything-V2-Small-hf",
        device=0 if torch.cuda.is_available() else -1,
    )
    print(f"[DEPTH] Ready in {time.time() - t0:.1f}s.", flush=True)
    return depth_pipe


def pack_chunk(chunk_idx: int, img_paths: list[Path], depth_paths: list[Path], out_dir: Path) -> Path:
    archive = out_dir / f"chunk_{chunk_idx:02d}.tar.gz"
    tmp_archive = out_dir / f"chunk_{chunk_idx:02d}.tar.gz.tmp"
    with tarfile.open(tmp_archive, "w:gz") as tar:
        for p in img_paths:
            if p.exists():
                tar.add(p, arcname=f"styles/{p.name}")
        for p in depth_paths:
            if p.exists():
                tar.add(p, arcname=f"depth/{p.name}")
    tmp_archive.rename(archive)
    size_mb = archive.stat().st_size / (1024 * 1024)
    (out_dir / f"chunk_{chunk_idx:02d}.ready").write_text(
        f"{len(img_paths)} imgs, {len(depth_paths)} depths, {size_mb:.1f} MB\n",
        encoding="utf-8",
    )
    print(
        f"[CHUNK {chunk_idx:02d}] Packed {len(img_paths)} imgs + {len(depth_paths)} depths -> {archive.name} ({size_mb:.1f} MB)",
        flush=True,
    )
    return archive


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", required=True)
    parser.add_argument("--mode", choices=["flagship", "all", "depth-only"], default="flagship")
    parser.add_argument("--out-dir", default="/content/out_atlas")
    parser.add_argument("--engine", choices=["sdxl", "flux", "auto"], default="sdxl")
    parser.add_argument("--model", default="black-forest-labs/FLUX.1-schnell")
    parser.add_argument("--steps", type=int, default=8)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--limit", type=int, default=0, help="Optional cap for partial batch runs")
    parser.add_argument("--chunk-size", type=int, default=80, help="Checkpoint tarball every N styles")
    args = parser.parse_args()

    out_dir = Path(args.out_dir)
    img_dir = out_dir / "styles"
    depth_dir = out_dir / "depth"
    img_dir.mkdir(parents=True, exist_ok=True)
    depth_dir.mkdir(parents=True, exist_ok=True)

    manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))

    if args.mode == "flagship":
        targets = [m for m in manifest if m.get("flagship") and not m.get("hasImage")]
    elif args.mode == "all":
        targets = [m for m in manifest if not m.get("hasImage")]
    else:
        targets = []

    if args.limit > 0:
        targets = targets[: args.limit]

    total_targets = len(targets)
    print(
        f"=== Aesthetic Atlas Colab Batch | mode={args.mode} | engine={args.engine} | targets={total_targets} | chunk_size={args.chunk_size} ===",
        flush=True,
    )

    if total_targets == 0:
        print("[DONE] Zero missing targets — nothing to generate.", flush=True)
        return

    pipe, mode_tag = load_image_pipeline(args.engine, args.model)
    depth_pipe = load_depth_pipeline()

    neg_prompt = "text, watermark, signature, logo, blurry, low quality, deformed, ugly frame border, split screen"
    chunk_size = max(1, args.chunk_size)
    chunk_imgs: list[Path] = []
    chunk_depths: list[Path] = []
    chunk_idx = 1
    t_batch = time.time()

    for idx, item in enumerate(targets, 1):
        sid = item["id"]
        out_img = img_dir / f"{sid}.jpg"
        out_depth = depth_dir / f"{sid}.png"

        t1 = time.time()
        if not (out_img.exists() and out_img.stat().st_size > 15_000):
            gen = torch.Generator(device="cpu").manual_seed(args.seed)
            if mode_tag == "sdxl":
                image = pipe(
                    prompt=item["prompt"],
                    negative_prompt=neg_prompt,
                    width=1024,
                    height=768,
                    num_inference_steps=args.steps,
                    guidance_scale=2.2,
                    generator=gen,
                ).images[0]
            else:
                image = pipe(
                    prompt=item["prompt"],
                    width=1024,
                    height=768,
                    num_inference_steps=4,
                    guidance_scale=0.0,
                    max_sequence_length=256,
                    generator=gen,
                ).images[0]
            image.save(out_img, format="JPEG", quality=91, optimize=True)
        else:
            image = Image.open(out_img).convert("RGB")

        if not (out_depth.exists() and out_depth.stat().st_size > 4_000):
            res = depth_pipe(image)
            depth_img = res["depth"].convert("L").resize((512, 384), Image.BICUBIC)
            depth_img.save(out_depth, format="PNG", optimize=True)

        chunk_imgs.append(out_img)
        chunk_depths.append(out_depth)

        elapsed_item = time.time() - t1
        if idx <= 5 or idx % 10 == 0 or idx == total_targets:
            avg_s = (time.time() - t_batch) / idx
            eta_m = (avg_s * (total_targets - idx)) / 60.0
            print(
                f"  [{idx}/{total_targets}] {sid} ({item['nameZh']}) | {elapsed_item:.1f}s | avg {avg_s:.1f}s | ETA {eta_m:.1f}m",
                flush=True,
            )

        if len(chunk_imgs) >= chunk_size or idx == total_targets:
            pack_chunk(chunk_idx, chunk_imgs, chunk_depths, out_dir)
            chunk_imgs = []
            chunk_depths = []
            chunk_idx += 1

    del pipe
    del depth_pipe
    gc.collect()
    torch.cuda.empty_cache()

    total_min = (time.time() - t_batch) / 60.0
    print(
        f"[DONE] Generated {total_targets} styles + depth maps in {total_min:.1f}m ({chunk_idx - 1} chunks).",
        flush=True,
    )


if __name__ == "__main__":
    main()
