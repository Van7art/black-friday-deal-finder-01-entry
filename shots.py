#!/usr/bin/env python3
"""Render each variant in the headless Chromium shell and save JPEG screenshots.

Usage: shots.py <variant> [variant ...]   (variants: vA vB vC)
Servers: vA 8123, vB 8124, vC 8125. Screenshots land in variants/<v>/screenshots/.
PNG from the shell is converted to JPEG (quality 82, long side <= 1280) so each
file stays under the 256 KiB gate cap.
"""
import json, os, subprocess, sys, time
from pathlib import Path

CH = os.path.expanduser("~/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell")
BASE = Path.home() / "workspace/makefun/black-friday-deal-finder-01-entry/variants"
PORTS = {"vA": 8123, "vB": 8124, "vC": 8125}
VIEWS = [
    ("1-home.jpg", "#/", 1280, 800),
    ("2-deal.jpg", "#/deal/airpods-pro-3", 1280, 800),
    ("3-filtered.jpg", "#/?cat=Audio&min=40", 1280, 800),
    ("4-phone.jpg", "#/", 390, 844),
]

def shot(variant, name, frag, w, h):
    port = PORTS[variant]
    outdir = BASE / variant / "screenshots"
    outdir.mkdir(parents=True, exist_ok=True)
    png = f"/tmp/shot-{variant}-{name}.png"
    url = f"http://127.0.0.1:{port}/{frag}"
    subprocess.run([CH, "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                    f"--window-size={w},{h}", "--virtual-time-budget=5000",
                    f"--screenshot={png}", url],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    # convert to JPEG, cap long side at 1280
    from PIL import Image
    im = Image.open(png).convert("RGB")
    if max(im.size) > 1280:
        r = 1280 / max(im.size)
        im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    jpg = outdir / name
    q = 82
    while True:
        im.save(jpg, "JPEG", quality=q, optimize=True)
        if jpg.stat().st_size <= 250 * 1024 or q <= 55:
            break
        q -= 8
    print(f"{variant}/{name}: {im.size[0]}x{im.size[1]} {jpg.stat().st_size} bytes q={q}")
    os.remove(png)

def main():
    variants = sys.argv[1:] or ["vA", "vB", "vC"]
    servers = {}
    for v in variants:
        appdir = BASE / v / "app"
        p = subprocess.Popen(["python3", "-m", "http.server", str(PORTS[v])],
                             cwd=appdir, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        servers[v] = p
    time.sleep(1.5)
    try:
        for v in variants:
            for name, frag, w, h in VIEWS:
                shot(v, name, frag, w, h)
    finally:
        for p in servers.values():
            p.terminate()

if __name__ == "__main__":
    main()
