# Adding new stuff

Something dropped? Here's how to get it on Seedhe Made. Every command shows you what
changed first and saves nothing until you add `-- --write`.

## A new song, EP or album

```bash
npm run catalog:refresh
```

This checks Apple Music for anything new from seedhe maut, Encore ABJ and Calm. Title, date,
label, cover, tracklist and the 30-second previews come with it. If it looks right:

```bash
npm run catalog:refresh -- --write
npm test
```

Two things Apple doesn't have, which you add by hand (then run `npm run catalog`):

- **The music video:** add it to `VIDEOS` in `scripts/catalog/build.py`, as the song title squashed to lowercase letters
  (`"dillijaleroz"`) → the YouTube video id.
- **Spotify:** add a line `[Title](https://open.spotify.com/album/<id>)` to
  `scripts/catalog/raw/spotify_disco.md`.

A **feature on someone else's song** isn't in their own catalogue, so add it to `MANUAL` in the same file,
with a link to where it was confirmed.

For a new **album or EP**, give it a colour and a one-line hook in `STYLE` in `content/eras.ts`, and its
album page, the story and the map will all use them. If it deserves a spot in "Where to start", add
picks for it too (see below).

## New merch

```bash
npm run merch
```

This reads the official store (MAAL) and lists anything new, gone, re-priced or sold out. New
pieces get filed under a drop by name; check the guess, then save:

```bash
npm run merch -- --write
```

To move a piece to a different drop, change its `drop` in `content/merch.json`. To add a whole
new drop, add it to `DROPS` in `content/merch.ts`.

## Tour dates

Add the show to the right leg in `content/tour.ts` (date as `YYYY-MM-DD`). New city? Add it to
`CITIES` with its latitude and longitude. Every leg links to where the dates come from, so add the
source too. `npm test` checks the dates are in order and every city is on the map.

## "Where to start"

The picks live in `content/start.ts`: five songs per chapter, each as `[release, song title]`. The
test fails if a title doesn't match a real song, so typos can't sneak through.

## Photos

Duo photos and live shots are in `content/gallery.ts`. Real photos only, each with a credit and a
link to where it was published.
