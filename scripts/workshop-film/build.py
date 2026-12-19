"""Build the Workshop reel locally. Use --install after checking output/workshop-film."""

import argparse
from hashlib import sha256
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
MEDIA = ROOT / "assets/images/workshop"
WORK = ROOT / "output/workshop-film"
CACHE = WORK / "segments"
FPS = 24
MOVIE = "desktop-pet-workshop.mp4"
POSTER = "workshop-poster.png"
LANGUAGES = ("zh-Hant", "zh-Hans", "en")
OPENING = ("今天，誰陪你？", "今天，谁陪你？", "Who’s joining your desktop today?")
CLOSING = (
    "到 Steam 工作坊，挑選你的桌寵。",
    "到 Steam 创意工坊，挑选你的桌宠。",
    "Pick your companion on Steam Workshop.",
)
ENCODE = [
    "-c:v",
    "libx264",
    "-preset",
    "fast",
    "-crf",
    "19",
    "-pix_fmt",
    "yuv420p",
    "-threads",
    "5",
    "-g",
    "96",
    "-video_track_timescale",
    "12288",
]
FFMPEG = ["ffmpeg", "-v", "error", "-y"]


def load_pets():
    script = (ROOT / "assets/js/workshop.js").read_text(encoding="utf-8")
    pets, _ = json.JSONDecoder().raw_decode(script.split("const pets = ", 1)[1])
    by_key = {p["key"]: p for p in pets}
    if len(pets) != len(by_key) or not all(re.fullmatch(r"\d+", k) for k in by_key):
        raise ValueError("Expected distinct numeric gallery keys")
    return by_key


def timeline(pets):
    # Keys select the art. They never appear in the rendered image or captions.
    featured = ["11", "12"]
    order = featured + [k for k in pets if k not in featured]
    yield "intro", 4, ["02", featured[0], "01", featured[1], "07"]
    for key in order:
        yield "pet", 3, [key]
    yield "outro", 4, list(pets)


def stamp(ms):
    seconds, frac = divmod(ms, 1000)
    minutes, seconds = divmod(seconds, 60)
    return f"{minutes // 60:02}:{minutes % 60:02}:{seconds:02}.{frac:03}"


def caption(kind, pet, locale):
    if kind == "intro":
        return OPENING[locale]
    if kind == "outro":
        return CLOSING[locale]
    title = "" if locale == 2 else f"{pet['names'][locale]} · {pet['actions'][locale]}\n"
    return title + pet["lines"][locale]


def plan(pets):
    scene = HERE / "scene.cjs"
    version = subprocess.check_output(["ffmpeg", "-version"]).splitlines()[0]
    base = sha256(
        scene.read_bytes()
        + (HERE / "package-lock.json").read_bytes()
        + json.dumps(ENCODE).encode()
        + version
    )
    frames = {}
    for key in pets:
        for i in range(1, 7):
            name = f"{key}-{i}.png"
            frames[name] = sha256((MEDIA / name).read_bytes()).hexdigest()

    shots = []
    start = 0
    for kind, seconds, keys in timeline(pets):
        cast = [{"key": k} for k in keys]
        if kind == "pet":
            p = pets[keys[0]]
            cast[0].update(name=p["names"][2], action=p["actions"][2], bg=p["bg"])
        params = dict(kind=kind, cast=cast, frames=seconds * FPS)
        digest = base.copy()
        digest.update(json.dumps(params).encode())
        for k in keys:
            for i in range(1, 7):
                digest.update(frames[f"{k}-{i}.png"].encode())
        sid = f"pet-{keys[0]}" if kind == "pet" else kind
        shots.append(
            dict(
                id=sid,
                start=start,
                end=start + seconds,
                segment=f"{sid}-{digest.hexdigest()[:20]}.mp4",
                scene=params,
            )
        )
        start += seconds
    return dict(fps=FPS, sources=frames, shots=shots, seconds=start, subtitles=list(LANGUAGES))


def render(shot):
    path = CACHE / shot["segment"]
    scene = shot["scene"]
    args = ["node", str(HERE / "scene.cjs"), json.dumps(scene)]
    if scene["kind"] == "intro":
        with (WORK / POSTER).open("wb") as poster:
            subprocess.run([*args, "29"], cwd=MEDIA, stdout=poster, check=True)
    if path.is_file():
        print("reuse", path.name, flush=True)
        return
    print("render", path.name, flush=True)
    temp = path.with_suffix(".partial.mp4")
    with subprocess.Popen(args, cwd=MEDIA, stdout=subprocess.PIPE) as renderer:
        try:
            subprocess.run(
                [
                    *FFMPEG,
                    "-f",
                    "rawvideo",
                    "-pix_fmt",
                    "rgba",
                    "-s",
                    "1280x720",
                    "-r",
                    str(FPS),
                    "-i",
                    "-",
                    *ENCODE,
                    str(temp),
                ],
                stdin=renderer.stdout,
                check=True,
            )
        finally:
            renderer.stdout.close()
        if renderer.wait():
            raise RuntimeError("Frame rendering failed")
    verify(temp, scene["frames"])
    temp.replace(path)


def verify(path, frames, audio=False):
    meta = json.loads(
        subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_streams", "-of", "json", str(path)]
        )
    )["streams"]
    v = meta[0]
    if (v["codec_name"], v["width"], v["height"], int(v["nb_frames"]), v["avg_frame_rate"]) != (
        "h264",
        1280,
        720,
        frames,
        f"{FPS}/1",
    ):
        raise RuntimeError(f"Unexpected video properties in {path}")
    if audio and (
        len(meta) != 2
        or meta[1]["codec_name"] != "aac"
        or abs(float(meta[1]["duration"]) - frames / FPS) > 1 / FPS
    ):
        raise RuntimeError("Audio mismatch")


def assemble(edl, pets):
    parts = []
    tracks = [["WEBVTT"] for _ in LANGUAGES]
    for shot in edl["shots"]:
        render(shot)
        parts.append(f"file 'segments/{shot['segment']}'")
        scene = shot["scene"]
        end_ms = shot["end"] * 1000 - (250 if scene["kind"] == "intro" else 200)
        timing = f"{stamp(shot['start'] * 1000)} --> {stamp(end_ms)}"
        # Keep the pose visible on small players even with native controls open.
        if scene["kind"] == "pet":
            timing += " line:2%"
        for lang, lines in enumerate(tracks):
            text = caption(scene["kind"], pets[scene["cast"][0]["key"]], lang)
            lines.append(timing + "\n" + text)
    for locale, lines in zip(LANGUAGES, tracks):
        (WORK / f"{locale}.vtt").write_text(
            "\n\n".join(lines) + "\n", encoding="utf-8", newline="\n"
        )
    (WORK / "clips.txt").write_text("\n".join(parts) + "\n", encoding="ascii")
    subprocess.run(
        [sys.executable, str(HERE / "score.py"), str(len(pets)), "score.wav"], cwd=WORK, check=True
    )
    subprocess.run(
        [
            *FFMPEG,
            "-f",
            "concat",
            "-i",
            "clips.txt",
            "-i",
            "score.wav",
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "160k",
            "-movflags",
            "+faststart",
            MOVIE,
        ],
        cwd=WORK,
        check=True,
    )
    verify(WORK / MOVIE, edl["seconds"] * FPS, audio=True)


def install(seconds):
    # Match cache keys on both video links, the poster, and the three subtitle tracks.
    page = ROOT / "creator-json.html"
    html = page.read_text(encoding="utf-8")
    names = [MOVIE, POSTER, *(lang + ".vtt" for lang in LANGUAGES)]
    for name in names:
        token = sha256((WORK / name).read_bytes()).hexdigest()[:12]
        src = "assets/images/workshop/" + name
        html, changes = re.subn(re.escape(src) + r'(?:\?v=[\w-]+)?(?=")', src + "?v=" + token, html)
        if changes != (2 if name == MOVIE else 1):
            raise ValueError(f"Unexpected references for {name}")
    display = f"{seconds // 60:02}:{seconds % 60:02}"
    html, n = re.subn(
        r"(<figcaption><strong>)\d+:\d+(</strong>)", r"\g<1>" + display + r"\g<2>", html
    )
    if n != 1:
        raise ValueError("Workshop duration label missing")
    for name in names:
        shutil.copyfile(WORK / name, MEDIA / name)
    page.write_text(html, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--install", action="store_true")
    args = parser.parse_args()
    CACHE.mkdir(parents=True, exist_ok=True)
    pets = load_pets()
    edl = plan(pets)
    (WORK / "edl.json").write_text(
        json.dumps(edl, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    assemble(edl, pets)
    if args.install:
        install(edl["seconds"])
    print("Verified", edl["seconds"], "seconds")
