#!/usr/bin/env python3
"""
Pick up new releases: re-reads seedhe maut's, Encore ABJ's and Calm's catalogues from
Apple's public iTunes lookup, rebuilds the catalogue, and lists what's new.

    npm run catalog:refresh            # show what's new, change nothing
    npm run catalog:refresh -- --write # save the new snapshots and rebuild content/catalog.json

Everything a new release needs comes with it: title, date, label, cover art, tracklist and
30-second previews. Two things are hand-picked in scripts/catalog/build.py, because Apple
doesn't have them: the YouTube video (VIDEOS) and the Spotify album id (SPOTIFY).
Features on other artists' songs aren't in the artists' own catalogues either; add those to
MANUAL in build.py.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
RAW = HERE / "raw"
CATALOG = ROOT / "content" / "catalog.json"
LOOKUP = "https://itunes.apple.com/lookup"

# Apple artist ids: the duo, Encore ABJ, and Calm (who has two artist pages on Apple).
DUO = 1233336608
SOLO = [1112331589, 5459097, 1508161628]


def get(params):
    url = f"{LOOKUP}?{urllib.parse.urlencode({**params, 'country': 'IN'})}"
    req = urllib.request.Request(url, headers={"User-Agent": "seedhe-made-catalog/1.0"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code not in (403, 429, 503) or attempt == 3:
                raise
            time.sleep(5 * (attempt + 1))
        finally:
            time.sleep(0.5)  # be polite


def albums_of(artist_id):
    return get({"id": artist_id, "entity": "album", "limit": 200})


def tracks_of(collections):
    """Collection + songs for every album, the same shape as the saved snapshots."""
    out = []
    for c in collections:
        out += get({"id": c["collectionId"], "entity": "song", "limit": 200})["results"]
    return out


def main():
    write = "--write" in sys.argv
    print("Reading the catalogues from Apple…")
    duo = albums_of(DUO)
    solo = {a: albums_of(a) for a in SOLO}
    sm_tracks = tracks_of(duo["results"][1:])
    solo_tracks = tracks_of([c for d in solo.values() for c in d["results"][1:]])

    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw"
        shutil.copytree(RAW, raw)
        (raw / "sm_albums.json").write_text(json.dumps(duo, ensure_ascii=False))
        for a, d in solo.items():
            (raw / f"artist_{a}.json").write_text(json.dumps(d, ensure_ascii=False))
        (raw / "sm_tracks.json").write_text(json.dumps(sm_tracks, ensure_ascii=False))
        (raw / "solo_tracks.json").write_text(json.dumps(solo_tracks, ensure_ascii=False))

        out = Path(tmp) / "catalog.json"
        env = {**os.environ, "CATALOG_RAW": str(raw), "CATALOG_OUT": str(out), "CATALOG_DOCS": tmp, "CATALOG_DATE": date.today().isoformat()}
        subprocess.run([sys.executable, "-I", str(HERE / "build.py")], env=env, check=True, stdout=subprocess.DEVNULL)

        before = {r["slug"]: r for r in json.loads(CATALOG.read_text())["releases"]}
        after = {r["slug"]: r for r in json.loads(out.read_text())["releases"]}
        added = [after[s] for s in after if s not in before]
        removed = [before[s] for s in before if s not in after]
        grown = [(s, len(before[s]["tracks"]), len(after[s]["tracks"])) for s in after if s in before and len(after[s]["tracks"]) != len(before[s]["tracks"])]

        print(f"\n{len(after)} releases (was {len(before)}).")
        for r in sorted(added, key=lambda r: r["date"]):
            todo = [x for x, missing in (("YouTube video", not r["youtube"]), ("Spotify id", not r["spotifyAlbumId"])) if missing]
            print(f"  NEW   {r['date']}  {r['title']}  ({r['kind']}, {len(r['tracks'])} tracks)" + (f"  - add by hand: {', '.join(todo)}" if todo else ""))
        for r in removed:
            print(f"  GONE  {r['date']}  {r['title']}  (no longer on Apple; check before saving)")
        for s, a, b in grown:
            print(f"  EDIT  {after[s]['title']}: {a} → {b} tracks")
        if not (added or removed or grown):
            print("  Nothing new.")

        if write:
            for f in ["sm_albums.json", "sm_tracks.json", "solo_tracks.json", *[f"artist_{a}.json" for a in SOLO]]:
                shutil.copy(raw / f, RAW / f)
            subprocess.run([sys.executable, "-I", str(HERE / "build.py")], env={**os.environ, "CATALOG_DATE": date.today().isoformat()}, check=True)
            print("Saved. Run `npm test` to check it, then look at the new release on the site.")
        else:
            print("\nNothing saved. Run with --write to save.")


if __name__ == "__main__":
    main()
