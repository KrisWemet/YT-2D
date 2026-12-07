#!/usr/bin/env python3
"""clean_holes.py [--tol N] keyed/X.png ... -> clear enclosed areas that are still the key blue.

key.py only removes enclosed holes whose colour is within 22 of the background; a hole the
image model shaded slightly darker (e.g. the gap between a stool and a leg) survives. This
clears any area of at least 150 px within TOL (default 45) of #9BCFFD. Prints what it cleared."""
import sys
import cv2
import numpy as np
from PIL import Image

KEY = np.array([0x9B, 0xCF, 0xFD], np.float32)
args = sys.argv[1:]
TOL = 45.0
if args[:1] == ["--tol"]:
    TOL, args = float(args[1]), args[2:]
for f in args:
    a = np.asarray(Image.open(f).convert("RGBA")).copy()
    near = (np.sqrt(((a[..., :3].astype(np.float32) - KEY) ** 2).sum(2)) < TOL) & (a[..., 3] > 0)
    n, lab, st, _ = cv2.connectedComponentsWithStats(near.astype(np.uint8), connectivity=4)
    cleared = [k for k in range(1, n) if st[k, cv2.CC_STAT_AREA] >= 150]
    if cleared:
        m = np.isin(lab, cleared)
        m = cv2.dilate(m.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & near
        a[m, 3] = 0
        Image.fromarray(a).save(f)
    print(f, "cleared", [int(st[k, cv2.CC_STAT_AREA]) for k in cleared])
