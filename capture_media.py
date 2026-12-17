#!/usr/bin/env python3
"""Captura screenshots, vídeo e GIF do TAI Lab real, em ./media.

Pré-requisitos (uma vez):
    pip install playwright && playwright install chromium
    # ffmpeg no PATH (para mp4 e gif)

Uso (com o sistema rodando, ex.: docker compose up -d):
    python capture_media.py                      # http://localhost:5173
    python capture_media.py http://localhost:5173
"""
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:5173"
OUT = Path("media")
OUT.mkdir(exist_ok=True)

# rótulos exatos do menu lateral (frontend/src/App.tsx)
VIEWS = [
    ("overview", "Overview"),
    ("problem-generator", "Problem Generator"),
    ("algorithm-simulator", "Algorithm Simulator"),
    ("ai-selection", "AI Algorithm Selection"),
    ("experiment-arena", "Experiment Arena"),
    ("verification-engine", "Verification Engine"),
    ("scientific-analytics", "Scientific Analytics"),
]

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(
        viewport={"width": 1440, "height": 900},
        device_scale_factor=2,
        color_scheme="dark",
        record_video_dir=str(OUT / "_raw"),
        record_video_size={"width": 1440, "height": 900},
    )
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.wait_for_timeout(1200)

    for slug, label in VIEWS:
        page.get_by_role("navigation").get_by_text(label, exact=True).first.click()
        page.wait_for_load_state("networkidle")
        page.wait_for_timeout(1800)
        page.screenshot(path=str(OUT / f"{slug}.png"))
        page.mouse.wheel(0, 500)          # rolagem suave para o vídeo
        page.wait_for_timeout(1200)
        page.mouse.wheel(0, -500)
        page.wait_for_timeout(600)
        print("ok", slug)

    video = page.video
    ctx.close()                           # finaliza o .webm
    raw = Path(video.path())
    b.close()

webm = OUT / "tai-lab-tour.webm"
raw.replace(webm)
mp4, gif = OUT / "tai-lab-tour.mp4", OUT / "tai-lab-tour.gif"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(webm), "-c:v", "libx264",
                "-crf", "26", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(mp4)], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(webm), "-vf",
                "fps=12,scale=900:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse",
                str(gif)], check=True)
print("pronto:", *sorted(x.name for x in OUT.iterdir() if x.is_file()))
