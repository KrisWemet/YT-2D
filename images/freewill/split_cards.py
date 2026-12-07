#!/usr/bin/env python3
"""Split keyed/cards.png into the four card sprites, left to right:
card_chickenfoot, card_snow, card_chicken, card_shovel."""
import os
import cv2
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
NAMES = ["card_chickenfoot", "card_snow", "card_chicken", "card_shovel"]
PAD = 12

im = np.asarray(Image.open(os.path.join(HERE, "keyed/cards.png")).convert("RGBA"))
solid = (im[..., 3] > 20).astype(np.uint8)
n, lab, stats, _ = cv2.connectedComponentsWithStats(solid, connectivity=8)
big = sorted(range(1, n), key=lambda k: -stats[k, cv2.CC_STAT_AREA])[:4]
big.sort(key=lambda k: stats[k, cv2.CC_STAT_LEFT])
assert len(big) == 4, f"expected 4 cards, found {len(big)}"
for name, k in zip(NAMES, big):
    x, y, w, h = (stats[k, c] for c in (cv2.CC_STAT_LEFT, cv2.CC_STAT_TOP, cv2.CC_STAT_WIDTH, cv2.CC_STAT_HEIGHT))
    crop = im[y:y + h, x:x + w].copy()
    crop[..., 3] = np.where(lab[y:y + h, x:x + w] == k, crop[..., 3], 0)
    out = np.zeros((h + 2 * PAD, w + 2 * PAD, 4), np.uint8)
    out[PAD:PAD + h, PAD:PAD + w] = crop
    Image.fromarray(out).save(os.path.join(HERE, f"keyed/{name}.png"))
    print(name, w, h)
