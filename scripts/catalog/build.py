#!/usr/bin/env python3
"""
Builds content/catalog.json - every seedhe maut release, solo release and
feature - from the research snapshots in scripts/catalog/raw/.

Sources (all fetched 2026-12-08):
  * Apple iTunes Search/Lookup API  - official label-supplied titles, dates,
    tracklists, 30-second previews and cover art (raw/*.json)
  * Spotify artist discography page - album ids for embeds (raw/spotify_disco.md)
  * Official YouTube channel @SeedheMaut - video ids (VIDEOS below)
  * Wikipedia "Seedhe Maut" + press links - features missing from Apple (MANUAL)

Run:  python3 -I scripts/catalog/build.py
"""
import json
import os
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
# refresh.py points these somewhere else for a dry run.
RAW = Path(os.environ.get("CATALOG_RAW") or Path(__file__).resolve().parent / "raw")
OUT = Path(os.environ.get("CATALOG_OUT") or ROOT / "content" / "catalog.json")
RETRIEVED = os.environ.get("CATALOG_DATE") or "2026-12-08"

WIKI = {"label": "Wikipedia", "url": "https://en.wikipedia.org/wiki/Seedhe_Maut"}


def load(name):
    return json.loads((RAW / name).read_text())


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKC", s).lower()
    s = re.sub(r"\(feat\.[^)]*\)|\[feat\.[^\]]*\]|ft\.? .*$", "", s)
    s = re.sub(r"\s*-\s*(single|ep)$", "", s)
    s = s.replace("’", "'").replace("‘", "'")
    s = re.sub(r"[^\wऀ-ॿ]+", "", s)
    return s


def slugify(s: str) -> str:
    s = s.replace("न", "na")
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-") or "untitled"


def art(url: str | None, size=600) -> str | None:
    return re.sub(r"/\d+x\d+bb\.", f"/{size}x{size}bb.", url) if url else None


def apple_src(kind: str, id_: int) -> dict:
    return {"label": "Apple Music", "url": f"https://music.apple.com/in/{kind}/{id_}"}


# ── Official YouTube videos (channel UCV9Mdim99sdyd56EqKJ52fg) ────────────────
# norm(track title) -> video id. Main music video preferred over lyric/visualiser.
VIDEOS = {
    "buzz": "EtRDi6HhCfg", "dillijaleroz": "iX3-YZb1-S0", "pancake": "H6H39VUGYYw",
    "red": "XCIYHCXQoxQ", "khushnahi": "iTqPXtJ6FQs", "namuna": "7VXyW1FQe8E",
    "srk": "7VXyW1FQe8E", "naksha": "0Ge9iUp_OlA", "soyinahi": "8YeHPj9Qcw4",
    "raatkirani": "mGwz92koI6o", "kaanchkeghar": "-TqG6O1YfXA", "tt": "vgpH9go537Q",
    "shutdown": "vgpH9go537Q", "buredin": "YlGTkStN5dw", "tourshit": "t_QZPzg-kTE",
    "idontmissthatlife": "adhIpm4nwKU", "jointinthebooth": "ADVNZM-qrT4",
    "nadaan": "GMGi2p63ga0", "shaktimaan": "JfqZ9R1pK-w", "101": "IUFPs3j341k",
    "pnp": "3Qw7PfvxFWA", "dehshat": "QxbiSDStQzw", "nanchaku": "3beb3HXqCms",
    "11k": "Q5r9-k7xYGw", "natkhat": "k9vnITNHqoM", "dikkat": "hJfQ-J6SLlk",
    "brandnew": "7pNo-geT_MA", "naamcheen": "3buqwoYKkL4", "namastute": "YuWUJg3Kdks",
    "khattaflow": "qVcHlaFZf6A", "tofa": "6ChZKvgpkG8", "w": "_9ITzdU4mlU",
    "hausla": "dm2RHGYRtas", "taakat": "FcmaxpvkSKo", "marnekebaadbhi": "tj7Tupbk9X0",
    "batti": "Fk0ySAL1dLs", "nallafreestyle": "60jigrI_owU", "नallafreestyle": "60jigrI_owU", "teendost": "y-PF51nSwFI",
    "anaadi": "UcnIQSufHkc", "maina": "ET8-iGMow2A", "chidiyaudd": "nbw96QEJJGM",
    "jua": "WtZ4_lCCTZU", "khoj": "e04zr2dpHdY", "tohkya": "7TCXqyCK6yE",
    "nawazuddin": "nTK0OEAzctM", "sarutha": "6J6Dx6bEdXs", "noenema": "_R_A4NYXapY",
    "dumpishaach": "ESAloNQSrPM", "doguna": "wjN3Ued41GY", "ball": "D0sK9NUtbwA",
    "mmm": "pJQVFwtzrZM", "yaad": "pJQVFwtzrZM", "saansle": "mR_kqRzXn0M",
    "kyu": "yOJQyZJcRso", "kranti": "g8YB5kuDbZo", "pankh": "x_pgqDX9eSc",
    # features (host artists' official uploads)
    "kodak": "Ecs-foVS74Q", "kuchmatkar": "5HuiDJeSjvw", "change": "OZWZn41Ow50",
    "dekh": "W-LffkVij3Q", "shehmaat": "2vzlh8srwSs", "topfloorshiii": "bj7uPt0JpBc",
    "dilli": "pGm7MGwQF3Q", "2good": "cvyMQMcisqg",
}
# Full-project visualisers, documentaries and live sets (not tied to one track)
EXTRA_VIDEOS = [
    {"id": "tFPTglGQe-0", "title": "SMX | 10 Years of Seedhe Maut", "kind": "documentary", "year": 2025},
    {"id": "mSkIMP-uOOs", "title": "DL91 FM - Full Mixtape (Visualiser)", "kind": "visualiser", "year": 2025, "release": "dl91-fm"},
    {"id": "EbX00r6yI5o", "title": "Lunch Break - Full Mixtape (Visualiser)", "kind": "visualiser", "year": 2023, "release": "lunch-break"},
    {"id": "4nJ0T5bV3Yg", "title": "Lunch Break India Tour Begins!", "kind": "tour", "year": 2024},
    {"id": "enNaUd1SZkg", "title": "Stadium Main Bhussi Bhardi, Ab Lunch Break Ki Ghanti!", "kind": "promo", "year": 2023},
    {"id": "NmdEsHzO-5M", "title": "Lunch Break Coming Soon", "kind": "promo", "year": 2023},
    {"id": "m2nyvn7sShI", "title": "Nayaab.World Philum", "kind": "film", "year": 2022, "release": "nayaab"},
    {"id": "3rEK6Ay7njg", "title": "The Making of Nayaab: Podcast", "kind": "documentary", "year": 2022, "release": "nayaab"},
    {"id": "2nR70Ej0Rk4", "title": "Seedhe Maut × NH7 Weekender 2022", "kind": "live", "year": 2022},
    {"id": "k4ghKNF8xOo", "title": "'न Tour' - Episode 1", "kind": "tour", "year": 2021},
    {"id": "vl9GCY_aiyU", "title": "'न Tour' - Episode 2", "kind": "tour", "year": 2021},
]

# ── Spotify album ids (from the official artist discography page) ─────────────
SPOTIFY = {}
for m in re.finditer(r"\[([^\]]+)\]\(https://open\.spotify\.com/album/([A-Za-z0-9]+)\)",
                     (RAW / "spotify_disco.md").read_text()):
    SPOTIFY.setdefault(norm(m.group(1).replace("\\|", "|")), m.group(2))

# ── seedhe maut's own Apple page ──────────────────────────────────────────────
KIND_BY_ID = {
    1804720075: "ep",          # 2 Ka Pahada (5-track version)
    1804729497: "album",       # Bayaan
    1804733505: "mixtape",     # न
    1804725962: "album",       # Nayaab
    1703238277: "mixtape",     # Lunch Break
    1762198505: "ep",          # SHAKTI
    1784665627: "ep",          # Kshama
    1812504728: "compilation", # DL91 FM
    6832975155: "ep",          # Don't Try This At Home (with KR$NA)
    1880407707: "feature",     # Holi Jam 2026 | Coke Studio Bharat
}
# Collaborations Wikipedia lists as seedhe maut singles even though another
# artist is billed first on Apple.
FORCE_SINGLE = {1804713994, 1689044400, 1811207562}  # No Enema, K-Pot, Class-Sikh Maut II
# Duplicate uploads to drop (keep the other copy)
DROP = {1884000993, 1804728466, 1586910294, 6807535778}
NOTES = {
    1804720075: "Debut EP, produced entirely by Sez on the Beat. Calm still rapped partly in English.",
    1804729497: "Debut album. Working title was 'Kranti'. Produced by Sez on the Beat.",
    1804733505: "Mixtape with 'Nanchaku' (ft. MC Stan) and 'No Enema' (ft. Foreign Beggars).",
    1804725962: "Second studio album, two years in the making. 'Anaadi' won Best Music Video at the 7th Radio City Freedom Awards.",
    1703238277: "30 tracks with KR$NA, Faris Shafi, Badshah, Raga and more. Their last project on Azadi Records.",
    1762198505: "Part one of a two-part set inspired by Ramdhari Singh Dinkar's poem 'Shakti Aur Kshama'. 'Raat Ki Rani' appeared in Call of Duty: Modern Warfare 4.",
    1784665627: "Part two of the Dinkar-inspired pair, on their own label DL91 Era.",
    1812504728: "DL91 Era label compilation, fully produced by Hurricane - their first project without Sez on the Beat.",
    6832975155: "Joint EP with KR$NA via Mass Appeal India, Kalamkaar and DL91.",
    1777837006: "Part of the 'TT / Shutdown' diss against SOS.",
    1777087271: "Part of the 'TT / Shutdown' diss against SOS.",
    1777087355: "Their final word in the 2024 beef with SOS.",
    1233336603: "Their first song together as a duo.",
    1779301308: "Freestyle on Charlie Sloth's 'Fire in the Booth'.",
}

releases = []
tracks_by_col = {}
for s in load("sm_tracks.json") + load("solo_tracks.json"):
    if s.get("wrapperType") == "track":
        tracks_by_col.setdefault(s["collectionId"], []).append(s)


def mk_tracks(col_id):
    out = []
    for t in sorted(tracks_by_col.get(col_id, []), key=lambda t: (t.get("discNumber", 1), t.get("trackNumber", 0))):
        key = norm(t["trackName"])
        out.append({
            "n": t.get("trackNumber"),
            "title": t["trackName"],
            "artists": t["artistName"],
            "durationMs": t.get("trackTimeMillis"),
            "appleTrackId": t["trackId"],
            "preview": t.get("previewUrl"),
            "youtube": VIDEOS.get(key),
        })
    return out


def base(col, credit, kind, extra_sources=()):
    cid = col["collectionId"]
    title = re.sub(r"\s*-\s*(Single|EP)$", "", col["collectionName"]).strip()
    title = re.sub(r"\s*\((feat|ft)\.[^)]*\)", "", title).strip()
    tracks = mk_tracks(cid)
    single_key = norm(tracks[0]["title"]) if len(tracks) == 1 else norm(title)
    return {
        "id": f"am-{cid}",
        "slug": slugify(title),
        "title": title,
        "kind": kind,
        "credit": credit,
        "artists": col["artistName"],
        "date": col["releaseDate"][:10],
        "datePrecision": "day",
        "label": re.sub(r"^℗ \d{4}\s*", "", col.get("copyright", "")).strip() or None,
        "trackCount": col.get("trackCount"),
        "artwork": art(col.get("artworkUrl100")),
        "appleId": cid,
        "spotifyAlbumId": SPOTIFY.get(norm(title)) if credit == "duo" else None,
        "youtube": VIDEOS.get(single_key) if len(tracks) <= 2 else None,
        "tracks": tracks,
        "note": NOTES.get(cid),
        "sources": [apple_src("album", cid), *extra_sources],
        "verified": True,
    }


for col in load("sm_albums.json")["results"][1:]:
    cid = col["collectionId"]
    if cid in DROP:
        continue
    if cid in KIND_BY_ID:
        kind = KIND_BY_ID[cid]
    elif cid in FORCE_SINGLE or col["artistName"].startswith("Seedhe Maut"):
        kind = "single"
    else:
        kind = "feature"
    extra = [WIKI] if kind in ("album", "mixtape", "ep", "compilation") else []
    releases.append(base(col, "duo", kind, extra))

# ── Encore ABJ (Apple artist 1112331589 - every entry checked as our Encore) ──
seen_encore = set()
for col in sorted(load("artist_1112331589.json")["results"][1:], key=lambda c: c["collectionId"]):
    key = norm(col["collectionName"])
    if key in seen_encore:  # e.g. the Hi Ram remix was uploaded twice
        continue
    seen_encore.add(key)
    kind = "project" if (col.get("trackCount") or 1) > 2 else (
        "single" if col["artistName"].startswith("Encore ABJ") else "feature")
    releases.append(base(col, "encore", kind))

# ── Calm - Apple merges several artists named "Calm"; keep only confirmed ones
calm_cols = load("artist_5459097.json")["results"][1:] + load("artist_1508161628.json")["results"][1:]
CALM_TITLES = {
    "rashtriyaaashiq": "DL91 ERA label credit",
    "carameltax": "Azadi Records label credit",
    "topfloorshiii": "Official video on Yashraj's channel, shared by seedhe maut fan pages",
    "stadiumcoupe": "Wikipedia (Calm with Smino, prod. Umair)",
    "penthousetapesvol1": "DL91 Era label credit",
    "boombayacalmremix": "DL91 Era label credit",
    "hotwheels": "r/seedhemautnation release post",
    "dilli": "Yungsta × Sez on the Beat 'MEEN' credits",
}
seen_calm = set()
for col in calm_cols:
    key = norm(re.sub(r"\s*-\s*(Single|EP)$", "", col["collectionName"]))
    if key in CALM_TITLES and key not in seen_calm:
        seen_calm.add(key)
        kind = "project" if (col.get("trackCount") or 1) > 2 else (
            "single" if col["artistName"].startswith("Calm") else "feature")
        r = base(col, "calm", kind)
        r["confirmedBy"] = CALM_TITLES[key]
        releases.append(r)


# ── Songs found only on other artists' releases (Apple song records) ──────────
def from_song(s, credit, kind="feature", note=None, extra=()):
    tid = s["trackId"]
    return {
        "id": f"am-t{tid}",
        "slug": slugify(s["trackName"]),
        "title": re.sub(r"\s*\((feat|ft)\.[^)]*\)", "", s["trackName"]).strip(),
        "kind": kind,
        "credit": credit,
        "artists": s["artistName"],
        "date": s["releaseDate"][:10],
        "datePrecision": "day",
        "label": None,
        "trackCount": 1,
        "artwork": art(s.get("artworkUrl100")),
        "appleId": tid,
        "spotifyAlbumId": None,
        "youtube": VIDEOS.get(norm(s["trackName"])),
        "project": s.get("collectionName"),
        "tracks": [{
            "n": 1, "title": s["trackName"], "artists": s["artistName"],
            "durationMs": s.get("trackTimeMillis"), "appleTrackId": tid,
            "preview": s.get("previewUrl"), "youtube": VIDEOS.get(norm(s["trackName"])),
        }],
        "note": note,
        "sources": [apple_src("song", tid), *extra],
        "verified": True,
    }


songs = {s["trackId"]: s for s in load("extra_songs.json")}
songs.update({s["trackId"]: s for s in load("id_lookups.json") + load("feature_lookups.json")
              if s.get("wrapperType") == "track"})
# Ohh No, Seedhe Maut Interlude, Hola Amigo, Sensitive, Kuch Mat Kar, Untitled,
# Mehenga, 7:30, 2 Good, Asambhav, CRITICS
SM_FEATURE_IDS = [1529326836, 1547654552, 6776950845, 1814144664, 6809402412, 6809402679,
                  1722484134, 1791052526, 1710152592, 1724181273, 1844971446]
for tid in SM_FEATURE_IDS:
    releases.append(from_song(songs[tid], "duo", "feature", extra=[WIKI]))
scalp = songs[1804732728]
releases.append(from_song(scalp, "duo", "single", "Politically charged collab with Delhi Sultanate.", [WIKI]))

# by title from the broad search (first/earliest matching record)
def first(pred):
    hits = sorted((s for s in songs.values() if pred(s)), key=lambda s: (s["releaseDate"], s["trackId"]))
    return hits[0] if hits else None

for title, artist in [("Sanki", "Ikka"), ("Bajenge", "Badshah"), ("Bazaar (feat. Seedhe Maut)", "Bharat Chauhan")]:
    s = first(lambda s: s["trackName"] == title and artist in s["artistName"])
    releases.append(from_song(s, "duo", "feature", extra=[WIKI]))

savage = first(lambda s: s["trackName"] == "Savage")
releases.append(from_song(savage, "both", "pre-duo",
                          "Encore ABJ and Calm on the same track, a year before seedhe maut officially formed.", [WIKI]))
for title in ["Wish You Were Here (feat. Rae & Encore ABJ)", "Sukoon", "Chaand (Tu Jo Dekh Le)", "Ipod Shuffle"]:
    s = first(lambda s: s["trackName"] == title)
    releases.append(from_song(s, "encore", "feature"))
s = first(lambda s: s["trackName"] == "dhundh(rozzz)")
r = from_song(s, "calm", "feature"); r["confirmedBy"] = "Hurricane & DL91 Era credit"; releases.append(r)

# ── Features with no Apple record we could match (web sources) ────────────────
MANUAL = [
    dict(title="Dekh", artists="Dee MC feat. Yungsta & Seedhe Maut", date="2018-08-18", datePrecision="day",
         youtube="W-LffkVij3Q", sources=[{"label": "Dee MC (Facebook announcement)", "url": "https://www.facebook.com/DeeMCOfficial/posts/2046816691995508/"}, WIKI]),
    dict(title="Sheh Maat", artists="Seedhe Maut", date="2021-10-01", datePrecision="month", kind="single",
         note="Anthem for the Chess Super League, made with Samay Raina and Sagar Shah.",
         youtube="2vzlh8srwSs", sources=[{"label": "YouTube (The Orchard)", "url": "https://www.youtube.com/watch?v=bd2PwhmYnUY"}, WIKI]),
    dict(title="KODAK", artists="King feat. Seedhe Maut", date="2024-07-05", datePrecision="day", project="Monopoly Moves",
         youtube="Ecs-foVS74Q", sources=[{"label": "ANI via Irish Sun", "url": "https://www.irishsun.com/news/274444754/king-kodak-song-out-now"}, WIKI]),
    dict(title="Guddi Check", artists="Pataka Boys (PAV4N, Sonnyjim, Kartik) feat. Seedhe Maut", date="2024-01-01", datePrecision="year",
         project="Thugs From Amritsar", sources=[{"label": "Bandcamp", "url": "https://pav4n.bandcamp.com/track/guddi-check-ft-seedhe-maut"}, WIKI]),
    dict(title="Change", artists="Seedhe Maut & Shekhinah", date="2024-01-01", datePrecision="year", kind="single",
         note="Made for Jameson Distilled Sounds with South African singer Shekhinah.",
         youtube="OZWZn41Ow50", sources=[{"label": "Jameson Distilled Sounds", "url": "https://www.jamesonwhiskey.com/en/jameson-distilled-sounds-malaysia-year-one/sound-distillery-malaysia/"}, WIKI]),
    dict(title="Bhundfaad", artists="Rawal feat. Seedhe Maut", date="2025-05-07", datePrecision="day", project="Sherdil",
         sources=[{"label": "YouTube (TuneCore)", "url": "https://www.youtube.com/watch?v=9UYgPqSN1yM"}, WIKI]),
]
for m in MANUAL:
    releases.append({
        "id": "web-" + slugify(m["title"]), "slug": slugify(m["title"]), "title": m["title"],
        "kind": m.get("kind", "feature"), "credit": "duo", "artists": m["artists"], "date": m["date"],
        "datePrecision": m["datePrecision"], "label": None, "trackCount": 1, "artwork": None,
        "appleId": None, "spotifyAlbumId": None, "youtube": m.get("youtube"), "project": m.get("project"),
        "tracks": [], "note": m.get("note"), "sources": m["sources"],
        "verified": m["datePrecision"] == "day",
    })

# ── Finalise ──────────────────────────────────────────────────────────────────
releases.sort(key=lambda r: (r["date"], r["title"]))
used = {}
for r in releases:
    r.setdefault("project", None)
    r.setdefault("confirmedBy", None)
    base_slug = r["slug"]
    n = used.get(base_slug, 0)
    used[base_slug] = n + 1
    if n:
        r["slug"] = f"{base_slug}-{r['date'][:4]}" if n == 1 else f"{base_slug}-{n + 1}"

catalog = {
    "generatedAt": RETRIEVED,
    "artist": {
        "name": "Seedhe Maut",
        "appleId": 1233336608,
        "spotifyId": "2oBG74gAocPMFv6Ij9ykdo",
        "youtubeChannel": "UCV9Mdim99sdyd56EqKJ52fg",
        "youtubeHandle": "@SeedheMaut",
        "website": "https://www.seedhemaut.com/",
        "store": "https://maal.seedhemaut.com/",
    },
    "members": [
        {"slug": "encore", "alias": "Encore ABJ", "name": "Abhijay Negi", "from": "Pauri Garhwal, Uttarakhand", "appleId": 1112331589},
        {"slug": "calm", "alias": "Calm", "name": "Siddhant Sharma", "from": "Nainital, Uttarakhand", "appleId": None},
    ],
    "releases": releases,
    "videos": EXTRA_VIDEOS,
}
OUT.write_text(json.dumps(catalog, ensure_ascii=False, indent=1))

# Human-readable review copy
CREDIT = {"duo": "seedhe maut", "encore": "Encore ABJ", "calm": "Calm", "both": "Encore ABJ & Calm (pre-duo)"}
md = [f"# seedhe maut - full catalogue\n\nGenerated {RETRIEVED} by `npm run catalog`. "
      f"{len(releases)} releases, {sum(len(r['tracks']) for r in releases)} tracks. "
      "▶ = official video, ? = date not confirmed to the day.\n"]
for credit in ["duo", "both", "encore", "calm"]:
    group = [r for r in releases if r["credit"] == credit]
    md.append(f"\n## {CREDIT[credit]} ({len(group)})\n\n| Date | Title | Type | Artists | Project / label |\n|---|---|---|---|---|")
    for r in group:
        flag = "" if r["datePrecision"] == "day" else " ?"
        vid = " ▶" if r["youtube"] else ""
        md.append(f"| {r['date']}{flag} | {r['title']}{vid} | {r['kind']} | {r['artists']} | {r.get('project') or r['label'] or ''} |")
md.append("\n## Tracklists\n")
for r in releases:
    if r["kind"] in ("album", "mixtape", "ep", "compilation", "project") and r["tracks"]:
        md.append(f"\n### {r['title']} - {r['date']}\n")
        md += [f"{t['n']}. {t['title']}{' ▶' if t['youtube'] else ''}" for t in r["tracks"]]
DOCS = Path(os.environ.get("CATALOG_DOCS") or ROOT / "docs")
DOCS.mkdir(exist_ok=True)
(DOCS / "catalog.md").write_text("\n".join(md) + "\n")

from collections import Counter
print("releases", len(releases), "tracks", sum(len(r["tracks"]) for r in releases))
print(Counter((r["credit"], r["kind"]) for r in releases))
print("with youtube", sum(1 for r in releases if r["youtube"] or any(t["youtube"] for t in r["tracks"])),
      "with spotify", sum(1 for r in releases if r["spotifyAlbumId"]),
      "unverified", [r["title"] for r in releases if not r["verified"]])
