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


SPRITES = ["j_shovel", "j_desk", "j_slap", "j_explain", "g_lean", "brain_top", "screen",
           "card_chickenfoot", "card_snow", "card_chicken", "card_shovel", "shed", "snack"]
JOE_LOOK = ("a tall simple white guy with a big round head, a small soft body, noodle arms with simple "
            "four-finger hands and short legs with rounded feet, flat white fill, small solid black oval eyes, "
            "simple curved black eyebrows, no nose, no hair, wearing a bright red baseball cap facing forward "
            "and a plain mustard-yellow T-shirt and blue jeans; no glasses, no lab coat")


def stage_pictures():
    import numpy as np
    from PIL import Image
    pm = path("images/freewill/prompts.md")
    check(os.path.exists(pm), "prompts.md exists")
    if os.path.exists(pm):
        txt = open(pm).read()
        for j in ["j_shovel", "j_desk", "j_slap", "j_explain"]:
            m = re.search(r"## " + j + r" .*?```\n(.*?)```", txt, re.S)
            check(bool(m) and JOE_LOOK in m.group(1), f"{j} prompt has Joe's look word for word")
        check("credits" in txt.lower(), "prompts.md notes the credits used")
    key = np.array([0x9B, 0xCF, 0xFD], np.float32)
    for name in SPRITES:
        f = path(f"images/freewill/keyed/{name}.png")
        if not os.path.exists(f):
            check(False, f"keyed/{name}.png exists")
            continue
        a = np.asarray(Image.open(f).convert("RGBA")).astype(np.float32)
        al = a[..., 3]
        border = np.concatenate([al[0], al[-1], al[:, 0], al[:, -1]])
        check(border.max() == 0, f"{name}: transparent border")
        solid = al > 128
        near = np.sqrt(((a[..., :3] - key) ** 2).sum(2)) < 40
        frac = (near & solid).sum() / max(solid.sum(), 1)
        check(frac < 0.002 or name == "screen", f"{name}: key-colour fringe {frac:.4%} < 0.2%")


def stage_sprites():
    sj, ts = path("images/freewill/sprites.json"), path("src/freewill/sprites.ts")
    check(os.path.exists(sj), "sprites.json exists")
    check(os.path.exists(ts) and open(ts).read().startswith("// generated by images/freewill/prep.py"), "sprites.ts generated")
    if not os.path.exists(sj):
        return
    K = json.load(open(sj))
    need = {"head": 3, "feet": 2}
    extra = {"j_slap": {"handL": 2, "handR": 2}, "j_explain": {"sign": 4}, "j_shovel": {"shovel": 4},
             "screen": {"left": 4, "right": 4}}
    for n in SPRITES:
        e = K.get(n)
        check(e is not None and os.path.exists(path("public/" + e["file"])), f"{n}: entry and public file")
        if e is None:
            continue
        w, h = e["w"], e["h"]
        fields = dict(extra.get(n, {}))
        if n.startswith("j_") or n == "g_lean":
            fields.update(need)
        for f, ln in fields.items():
            v = e.get(f)
            ok = isinstance(v, list) and len(v) == ln and 0 <= v[0] <= w and 0 <= v[1] <= h
            if ok and ln == 4:
                ok = v[0] < v[2] <= w and v[1] < v[3] <= h
            check(ok, f"{n}.{f} inside {w}x{h}: {v}")
    b = K.get("brain_top", {})
    check(0.4 * b.get("w", 0) <= b.get("mid", -1) <= 0.6 * b.get("w", 0), f"brain_top.mid in the middle fifth: {b.get('mid')}")
    s_ = K.get("screen", {})
    if "left" in s_ and "right" in s_:
        check(s_["left"][2] < s_["right"][0], "screen panels left of / right of the divider")
    j = K.get("j_slap", {})
    if "handL" in j and "handR" in j:
        check(j["handL"][0] < j["head"][0] < j["handR"][0], "j_slap: handL on the image's left, handR on its right")


def stage_beats():
    import wave
    tp, bm, sx = path("src/freewill/timing.ts"), path("images/freewill/beats.md"), path("src/freewill/Sfx.tsx")
    for f in [tp, bm, sx, path("images/freewill/sfx.py")]:
        check(os.path.exists(f), f"{os.path.relpath(f, ROOT)} exists")
    if not os.path.exists(tp):
        return
    src = open(tp).read()
    check("export const FPS = 60;" in src and "export const VO_AT = 0.1;" in src, "FPS 60, VO_AT 0.1")
    w = json.load(open(path("images/freewill/words.json")))
    starts = [x["s"] + 0.1 for x in w["words"]]
    ends = [x["e"] + 0.1 for x in w["words"]]
    dur = float(re.search(r"export const DUR = ([\d.]+);", src).group(1))
    check(ends[-1] + 0.8 <= dur <= ends[-1] + 2.0, f"DUR {dur} leaves 0.8-2 s after the last word ({ends[-1]:.2f})")
    body = src[src.index("export const T"):]
    pairs = re.findall(r"(\w+): ([\d.]+)", body)
    check(len(pairs) >= 30, f"T has at least 30 keys ({len(pairs)})")
    bad = [(k, v) for k, v in pairs if not k.startswith("l") or not k.endswith("End")
           if min(abs(float(v) - s_) for s_ in starts) > 0.011]
    check(not bad, f"every T word key is a word start + 0.1 ({bad})")
    badl = [(k, v) for k, v in pairs if k.startswith("l") and k.endswith("End") and min(abs(float(v) - e) for e in ends) > 0.011]
    check(not badl, f"every line end is a word end + 0.1 ({badl})")
    for n in ["unzip", "sting", "crumple", "scribble", "cluck"]:
        f = path(f"public/freewill/sfx/{n}.wav")
        ok = os.path.exists(f)
        if ok:
            with wave.open(f) as wv:
                ok = wv.getframerate() == 48000 and wv.getnchannels() == 1
        check(ok, f"sfx {n}.wav, 48 kHz mono")
    if os.path.exists(sx):
        s2 = open(sx).read()
        dbs = [float(d) for d in re.findall(r"db: (-?[\d.]+)", s2)]
        check(dbs and all(-30 <= d <= -18 for d in dbs), f"cue levels within -30..-18 dB ({sorted(set(dbs))})")
        for m in set(re.findall(r"([PF])\('(\w+)'\)", s2)):
            f = path(("public/pigeon/sfx/" if m[0] == "P" else "public/freewill/sfx/") + m[1] + ".wav")
            check(os.path.exists(f), f"cue file {os.path.relpath(f, ROOT)} exists")
    r = subprocess.run(["npx", "tsc", "--noEmit"], cwd=ROOT, capture_output=True, text=True)
    check(r.returncode == 0, "tsc --noEmit clean " + r.stdout[-300:])


def stage_scene():
    sc, sh, root = path("src/freewill/Scene.tsx"), path("src/freewill/Short.tsx"), open(path("src/Root.tsx")).read()
    check(os.path.exists(sc) and os.path.exists(sh), "Scene.tsx and Short.tsx exist")
    check('id="FreeWillShort"' in root and "Math.round(FWDUR * FPS)" in root.replace("FPS)", "FPS)"), "FreeWillShort registered with its DUR")
    if not os.path.exists(sc):
        return
    s_ = open(sc).read()
    check("const SNOW_SIDE = 'left'" in s_, "SNOW_SIDE = 'left'")
    check(re.search(r"SHOVEL_HAND\s*=\s*'handL'", s_) is not None, "the shovel card goes under handL (Joe's left hand)")
    check(re.search(r"TALKING_HALF\s*=\s*'left'", s_) is not None, "the talking half is the left half")
    for txt in ["I KNOW WHAT I'M DOING", "I DON'T KNOW", "CHICKEN SHED.", "OBVIOUSLY.", "REASON", "I WAS HUNGRY",
                "BECAUSE I WANTED TO", "DID YOU KNOW", "FREE WILL", "ISN'T REAL?"]:
        check(txt in s_, f"text '{txt}' in the scene")
    check("take1.mp3" in open(sh).read() if os.path.exists(sh) else False, "Short plays take1.mp3")
    r = subprocess.run(["npx", "tsc", "--noEmit"], cwd=ROOT, capture_output=True, text=True)
    check(r.returncode == 0, "tsc --noEmit clean " + r.stdout[-300:])
    qa = path("out/qa-loop")
    r = subprocess.run(["node", "scripts/stills.mjs", qa, "0.25", "FreeWillShort", "0", "47.59"], cwd=ROOT, capture_output=True, text=True)
    a, b = path("out/qa-loop/t00000.png"), path("out/qa-loop/t47.59.png")
    if r.returncode == 0 and os.path.exists(a) and os.path.exists(b):
        import numpy as np
        from PIL import Image
        d = np.abs(np.asarray(Image.open(a).convert("RGB"), np.float32) - np.asarray(Image.open(b).convert("RGB"), np.float32)).mean()
        check(d <= 1.5, f"last frame matches frame 0 (mean diff {d:.2f})")
    else:
        check(False, "loop stills rendered " + r.stderr[-300:])


MP4 = "out/free-will-split-brain-4K.mp4"


def stage_render():
    f = path(MP4)
    check(os.path.exists(f), MP4 + " rendered")
    check(os.path.exists(path("docs/freewill-storyboard.jpg")), "docs/freewill-storyboard.jpg exists")
    if not os.path.exists(f):
        return
    dur = float(re.search(r"export const DUR = ([0-9.]+)", open(path("src/freewill/timing.ts")).read()).group(1))
    v = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries",
                        "stream=width,height,r_frame_rate,nb_read_packets", "-of", "json", f], capture_output=True, text=True)
    st = json.loads(v.stdout)["streams"][0]
    check((st["width"], st["height"]) == (2160, 3840), f"2160x3840 ({st['width']}x{st['height']})")
    check(st["r_frame_rate"] == "60/1", f"60/1 fps ({st['r_frame_rate']})")
    check(int(st["nb_read_packets"]) == round(dur * 60), f"{round(dur * 60)} frames ({st['nb_read_packets']})")
    a = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=duration", "-of", "json", f],
                       capture_output=True, text=True)
    ad = float(json.loads(a.stdout)["streams"][0]["duration"])
    check(abs(ad - dur) <= 0.05, f"audio {ad:.3f} s within 0.05 of {dur}")
    e = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    i_ = float(re.findall(r"^\s+I:\s+(-?[0-9.]+) LUFS", e, re.M)[-1])
    pk = float(re.findall(r"^\s+Peak:\s+(-?[0-9.]+) dBFS", e, re.M)[-1])
    check(-21 <= i_ <= -17, f"loudness {i_} LUFS in -21..-17")
    check(pk <= -1, f"true peak {pk} dBFS <= -1")
    import numpy as np
    n = 270 * 480
    def grey(sel):
        raw = subprocess.run(["ffmpeg", "-v", "error"] + sel + ["-i", f, "-vf", "scale=270:480,format=gray", "-f", "rawvideo", "-"],
                             capture_output=True).stdout
        return np.frombuffer(raw, np.uint8).astype(np.float32)
    first, last = grey(["-t", "0.01"])[:n], grey(["-sseof", "-0.2"])[-n:]  # frame 0; the last frame of the final 0.2 s
    d = float(np.abs(first - last).mean()) if first.size == last.size == 270 * 480 else 999
    check(d <= 1.5, f"last video frame matches frame 0 (mean diff {d:.2f})")


def stage_package():
    th = open(path("src/thumbs/Thumbs.tsx")).read()
    check("export const FreeWillThumb" in th and "FREE WILL" in th and "ISN'T REAL?" in th, "FreeWillThumb with the hook words")
    check('<Still id="FreeWillThumb"' in open(path("src/Root.tsx")).read(), "FreeWillThumb registered as a Still")
    jpg = path("thumbnails/free-will-split-brain-thumbnail.jpg")
    if os.path.exists(jpg):
        from PIL import Image
        check(Image.open(jpg).size == (1080, 1920), "thumbnail is 1080x1920")
    else:
        check(False, "thumbnails/free-will-split-brain-thumbnail.jpg exists")
    up = open(path("publish/upload-details.md")).read()
    m = re.search(r"## Free will 1: The split brain(.*?)(\n## |\Z)", up, re.S)
    check(m is not None, "upload details has a 'Free will 1: The split brain' section")
    if m:
        sec = m.group(1)
        check("out/free-will-split-brain-4K.mp4" in sec and "thumbnails/free-will-split-brain-thumbnail.jpg" in sec, "section names the file and thumbnail")
        t = re.search(r"\*\*Title\*\*\s*```\s*(.+?)\s*```", sec, re.S)
        title = t.group(1) if t else ""
        check(bool(title) and not re.search(r"proof|proves|science says", title, re.I), f"title present and free of proof/proves/science says ({title!r})")
        check("Gazzaniga" in sec and "#shorts" in sec and "**Tags**" in sec, "description has sources, hashtags and tags")
    rd = open(path("README.md")).read()
    check("FreeWillShort out/free-will-split-brain-4K.mp4" in rd and "FreeWillThumb" in rd, "README has the render and still commands")
    check("docs/freewill-storyboard.jpg" in rd and "free-will-split-brain-thumbnail.jpg" in rd, "README lists the Short with storyboard and thumbnail")
    check(re.search(r"health or medicine", rd) is not None and "Did you know" in rd and "foil" in rd, "README house style covers contrarian Shorts")
    check(re.search(r"\| Pisa \| Free will", rd) is not None, "README cost table has a Free will column")
    r = subprocess.run(["npx", "tsc", "--noEmit"], cwd=ROOT, capture_output=True, text=True)
    check(r.returncode == 0, "tsc --noEmit clean " + r.stdout[-300:])
    r = subprocess.run(["git", "ls-files", "out"], cwd=ROOT, capture_output=True, text=True)
    check(r.stdout.strip() == "", "no out/ files tracked")


STAGES = {"setup": stage_setup, "factcheck": stage_factcheck, "voice": stage_voice, "pictures": stage_pictures,
          "sprites": stage_sprites, "beats": stage_beats, "scene": stage_scene, "render": stage_render,
          "package": stage_package}

if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in STAGES:
        print("stages: " + ", ".join(STAGES))
        sys.exit(2)
    STAGES[sys.argv[1]]()
    print(f"{len(FAIL)} failed")
    sys.exit(1 if FAIL else 0)
