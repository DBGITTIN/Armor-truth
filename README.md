# Armor of Truth

A youth study game for Dallas Bryant's *Apostolic Apologetics: Youth Study Guide* (Contending for Truth Ministries, November 2026). Players take randomized challenges, earn the armor of Ephesians 6, and open rooms in Truth Castle.

The question bank is original summary material for the author to correct. It is not the book. KJV lines are not included; verse cards cite a reference and wait for a canonical library file. See [docs/CONTENT_REVIEW.md](docs/CONTENT_REVIEW.md).

## Play

```bash
python3 -m http.server 8741
```

Open [http://127.0.0.1:8741/](http://127.0.0.1:8741/).

Or open `index.html` directly from disk. Script tags load the content bank either way.

- `standalone-quiz.html` — quiz and true/false
- `standalone-comeback.html` — draft comeback cards
- `standalone-matching.html` — memory matching

Create a contender, take cards from the watch, and spend skill points when you level. Truth Castle opens at level 2. Five correct challenges in a part equip the matching piece of armor. A tier trial stands at levels 5, 10, 15, and 20; experience waits at each gate until the trial is passed.

Progress is saved in this browser. Export, import, or reset it from You. Import a canonical content JSON from Ledger.

## Tests

```bash
node --test tests/*.test.js
```

## For the author

- Wording, part titles, armor mapping, and pacing: `content/`
- How to add a question, a room, or a pacing change: [docs/GUIDE.md](docs/GUIDE.md)
- Assumptions, the library JSON schema, and open questions: [docs/CONTENT_REVIEW.md](docs/CONTENT_REVIEW.md)
- Every item id: [docs/CONTENT_INDEX.md](docs/CONTENT_INDEX.md)

Regenerate the index with `node scripts/build-content-index.js`.
