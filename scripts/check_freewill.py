#!/usr/bin/env python3
"""Checks for the free will split-brain Short, one stage per build task.

Usage: python3 scripts/check_freewill.py <stage>
Exits 0 when every check in the stage passes, 1 otherwise.
"""
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FAIL = []


def check(ok, msg):
    print(("PASS " if ok else "FAIL ") + msg)
    if not ok:
        FAIL.append(msg)


def path(p):
    return os.path.join(ROOT, p)


def stage_setup():
    r = subprocess.run([sys.executable, "-c", "import cv2, faster_whisper"], capture_output=True)
    check(r.returncode == 0, "cv2 and faster_whisper import")
    check(os.path.exists(path("scripts/tighten.py")), "scripts/tighten.py present (PR #3 branch merged)")
    check(os.path.exists(path("src/tickle/Scene.tsx")), "src/tickle present (PR #3 branch merged)")
    check(os.path.isdir(path("node_modules/remotion")), "node_modules installed")
    r = subprocess.run(["npx", "tsc", "--noEmit"], cwd=ROOT, capture_output=True, text=True)
    check(r.returncode == 0 and not r.stdout.strip(), "tsc --noEmit clean")


def stage_factcheck():
    fc, vo = path("images/freewill/fact-check.md"), path("images/freewill/vo_text.txt")
    check(os.path.exists(fc), "fact-check.md exists")
    check(os.path.exists(vo), "vo_text.txt exists")
    if not (os.path.exists(fc) and os.path.exists(vo)):
        return
    text = open(vo).read()
    n = len(text.split())
    check(125 <= n <= 140, f"narration is 125-140 words ({n})")
    check(not re.search(r"[\u2460-\u2473]|\(|opens|closes", text), "no loop markers in narration")
    check("chicken shed" in text and "shovel" in text, "patient quote present")
    check("Did you know" not in text, "hook is on screen only, not voiced")
    f = open(fc).read().lower()
    for k in ["left hemisphere", "right hemisphere", "left hand", "right hand", "chicken claw", "snow",
              "http", "interpreter", "change"]:
        check(k in f, f"fact-check mentions '{k}'")


STAGES = {"setup": stage_setup, "factcheck": stage_factcheck}

if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in STAGES:
        print("stages: " + ", ".join(STAGES))
        sys.exit(2)
    STAGES[sys.argv[1]]()
    print(f"{len(FAIL)} failed")
    sys.exit(1 if FAIL else 0)
