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


def norm(t):
    return [w for w in re.sub(r"[^a-z0-9' ]", " ", t.lower().replace("\u2019", "'")).split() if w]


def stage_voice():
    for f in ["public/freewill/vo/take1_raw.mp3", "public/freewill/vo/take1.mp3", "images/freewill/words.json"]:
        check(os.path.exists(path(f)), f"{f} exists")
    if not os.path.exists(path("images/freewill/words.json")):
        return
    w = json.load(open(path("images/freewill/words.json")))
    check(40 <= w["duration"] <= 50, f"duration 40-50 s ({w['duration']:.2f})")
    early = [p for p in w["pauses"] if p["s"] < 6 and p["e"] - p["s"] > 0.32]
    check(not early, f"no pause over 0.32 s before 6 s ({early})")
    heard = norm(" ".join(x["w"] for x in w["words"]))
    want = norm(open(path("images/freewill/vo_text.txt")).read())
    import difflib
    sm = difflib.SequenceMatcher(None, want, heard)
    bad = [(want[a:b], heard[c:d]) for op, a, b, c, d in sm.get_opcodes() if op != "equal"]
    ok_words = {"seizures", "chicken", "shovel", "claw"}
    real = [x for x in bad if not (set(x[0]) <= ok_words and len(x[0]) == len(x[1]))]
    check(not real, f"words match the script in order (diffs: {real})")


STAGES = {"setup": stage_setup, "factcheck": stage_factcheck, "voice": stage_voice}

if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in STAGES:
        print("stages: " + ", ".join(STAGES))
        sys.exit(2)
    STAGES[sys.argv[1]]()
    print(f"{len(FAIL)} failed")
    sys.exit(1 if FAIL else 0)
