# Content review

This game does not contain the text of *Apostolic Apologetics: Youth Study Guide*. Every teaching line in the bank is an original summary, marked unverified, so Dallas Bryant can correct it against the book. Scripture citations are references only. No KJV sentence is stored.

## Files the canonical library replaces

All player-facing study content lives under `content/`. Engine code in `js/` should not need edits when wording changes.

| Path | What it holds |
| --- | --- |
| `content/prelude.js` | Stamps `libraryId: null` and `verified: false` on source items |
| `content/parts.js` | The 14 part titles. Provisional titles are flagged |
| `content/stats.js` | Display names for Faith, Wisdom, Courage, Knowledge |
| `content/mapping.js` | The only Ephesians 6 armor table, room unlock rules, and pacing numbers |
| `content/rooms.js` | Castle room names and descriptions |
| `content/visitors.js` | Draft NPC scenes |
| `content/capstones.js` | Tier-trial names |
| `content/defense-flavor.js` | Doubt-enemy names |
| `content/quiz-a.js` | Quiz and true/false, parts 1–4 |
| `content/quiz-b.js` | Quiz and true/false, parts 5–8 |
| `content/quiz-c.js` | Quiz and true/false, parts 9–14 |
| `content/comeback.js` | Draft "They say / You say" cards |
| `content/matching.js` | Term/definition cards, including draft Greek and Hebrew glosses |
| `content/logic.js` | Suicide-claim and turn-around puzzles |
| `content/design.js` | F.I.R.S.T. detective and specified-complexity vs. god-of-the-gaps |
| `content/verses.js` | Reference-only placeholders. `text` is `PENDING_LIBRARY` |
| `content/library.example.json` | Shape of a library overlay. Not loaded automatically |

`docs/CONTENT_INDEX.md` is a generated list of every item id.

## Flags on every content item

Source items are created with `AOT_ITEM()`, which forces:

- `id` — stable string. Do not renumber existing ids; the library matches on `id`.
- `libraryId` — `null` until the canonical file sets it.
- `part` — book part, 1 through 14.
- `sourceConcept` — the idea the item is exercising, such as `law of non-contradiction` or `Kalam cosmological argument`.
- `verified` — `false` in source. Set `true` only in the library overlay.
- `draft` — `true` on comeback cards, visitor scenes, and the Greek/Hebrew word cards. The game shows a draft banner.

Comeback explanations in the source begin with `DRAFT`. Word-card definitions begin with `DRAFT GLOSS`.

## Expected library JSON

Drop a file at `content/library.json` when the game is served over HTTP (the sample server, or any static host). On `file://`, browsers block `fetch`, so use **Ledger → Import canonical library JSON** in the game. That copy is kept in `localStorage` under `aot-library-v1`.

```json
{
  "schemaVersion": 1,
  "entries": [],
  "parts": [],
  "rooms": [],
  "visitors": [],
  "capstones": [],
  "defenseEnemies": [],
  "stats": [],
  "mapping": {
    "armor": [],
    "rooms": [],
    "pacing": {}
  }
}
```

`schemaVersion` must be `1`. Unknown versions are rejected.

`entries` are challenge items. An entry with an existing `id` is a shallow merge: each provided key replaces that field, and arrays replace rather than append. A new `id` is added. Send only the fields that changed. Example for the day the KJV line is supplied:

```json
{
  "schemaVersion": 1,
  "entries": [
    {
      "id": "verse-eph-6-14",
      "libraryId": "LIB-EPH-6-14",
      "verified": true,
      "text": "KJV sentence with ____ where the blank goes",
      "answers": ["truth"],
      "accepted": [["truth"]],
      "explanation": "Library explanation."
    }
  ]
}
```

Until `text` is something other than `PENDING_LIBRARY` and `answers` is non-empty, the verse card is not playable. The engine will not invent wording.

`parts`, `rooms`, `visitors`, `capstones`, `defenseEnemies`, and `stats` merge by `id` the same way.

`mapping` is special because it is the Ephesians 6 table:

- `mapping.armor` merges by armor `id` (`belt`, `breastplate`, `feet`, `shield`, `helmet`, `sword`).
- `mapping.rooms` merges by room `id`.
- `mapping.pacing` overlays keys. A provided `tiers` array replaces the tier list. A provided `xpByDifficulty` object merges by difficulty. Set `xpToNext` to an object keyed by level (`{"1": 60, "2": 80}`) to replace the XP formula.

Verse blank contract, once the library fills a card:

- `text` contains the KJV line with `____` for each blank, in order.
- `answers` is one expected string per blank.
- `accepted` is optional. `accepted[i]` is a list of extra spellings for blank `i`.
- Grading ignores case and punctuation.

## Assumptions that need verification

### Part titles

Named in the game brief, and used as given:

1. Truth and Logic
2. The Beginning
3. Design and Fine-Tuning
4. The Moral Law
5. Meaning and Suffering
6. Can We Trust the Bible?
7. The Resurrection
8. Who Is Jesus, Really?
9. Common Objections
10. Sharing Your Faith
11. Prayer and Doubt (Hard Questions)
14. Sex and Identity (Hard Questions)

**Inferred, provisional, and not from the book:**

- **Part 12 — "Worldviews and Other Faiths."** The brief says the Hard Questions section is parts 11–14 and names 11 and 14 only. Part 12 was inferred as a comparison of worldviews and other faiths.
- **Part 13 — "Judgment, Mercy, and the Life to Come."** Inferred as the remaining Hard Questions slot. The game avoids graphic judgment scenes on purpose.

Both are `provisional: true` in `content/parts.js`, and their rooms say so on the map.

### Armor table

`content/mapping.js` follows the brief's one-to-one list. It is `provisional: true`.

| Piece | Parts | Threshold | Bonus (game design, not from the book) | Verse ref stored, not quoted |
| --- | --- | --- | --- | --- |
| Belt of Truth | 1 | 5 correct | +15% XP | Ephesians 6:14 |
| Breastplate of Righteousness | 4 | 5 | +4 gate integrity in defense | Ephesians 6:14 |
| Feet of the gospel of peace | 10 | 5 | Visitor rewards ×1.5 | Ephesians 6:15 |
| Shield of Faith | 5 and 11, combined | 5 | One retry on those parts | Ephesians 6:16 |
| Helmet of Salvation | 8 and 7, combined | 5 | Shows the source concept on those parts | Ephesians 6:17 |
| Sword of the Spirit | 6 | 5 | Once per card, removes two wrong options | Ephesians 6:17 |

Verse numbers for the pieces are the usual Ephesians 6 assignments and are marked provisional inside the mapping note. Ephesians 6:18 is reserved as a prayer reference and is flagged `provisionalRef`.

A "challenge" for the threshold is one correctly answered item. Replays and repeated ids do not count again. Wrong answers do not count.

### Castle rooms

Room names, unlock levels, and what each room does are game inventions. The links to parts follow the brief where it named a room (Observatory, Library and DNA exhibit, Training Yard, Counselor's Chamber) and were extended to the other parts:

| Room | Part |
| --- | --- |
| Hall of Truth | 1 |
| Observatory | 2 |
| Library and DNA Exhibit | 3 |
| Hall of the Law | 4 |
| Garden of Hope | 5 |
| Scriptorium | 6 |
| Dawn Court | 7 |
| Throne Room | 8 |
| Training Yard | 9 |
| Peace Gate | 10 |
| Prayer Tower | 11 |
| Council Chamber (provisional) | 12 |
| Mercy Court (provisional) | 13 |
| Counselor's Chamber | 14 |

The castle itself is named **Truth Castle** by default. The player can rename it on the You screen. That rename is a local preference, not a claim about the book.

### Theology boundary used while writing

The bank teaches only this, because it is what the brief required:

- God is one.
- Jesus is the one true God.
- He is not a second god, and he is not a teacher only.
- The fullness of God dwells in Jesus bodily. Colossians 2:9 is cited. The KJV sentence is not written out.

The bank does not explain, defend, or argue in Trinitarian terms. It also does not invent a finer Oneness distinction the book may draw (for example how it speaks of the Father, the Spirit, or baptism). Those passages were left out on purpose. Baptismal wording is omitted.

Attributed arguments (Koukl, Noyes, Lewis, Plantinga, Lennox, Behe, Strobel, Wallace) are short original summaries, not quotations. Noyes is not given a first name, because the brief did not.

### Other content assumptions

- F.I.R.S.T. expands exactly as the brief: Fine-tuned, Intelligible, Running down, Stretched-out heavens, Time had a beginning.
- Greek and Hebrew cards (`emet`, `aletheia`, `katartizo`, `syneidesis`, `yatsar`) are draft glosses. Quizzes tell the player the gloss is draft. They do not grade the book's definition.
- Comeback cards and visitor scenes are original practice dialogue, all marked draft.
- Part 14 stays non-graphic: feelings are real, the body counts, speak without contempt.
- Many verse references beyond Ephesians 6, Colossians 2:9, and Acts 17:11 are marked `provisionalRef: true`. They are suggestions, not a confirmed memory list.
- Tier names (Squire, Defender, Contender, Armor-Bearer) and trial names are game language.
- Stat effects (see `docs/GUIDE.md`) are game design.

## Questions for Dallas

These did not block the build.

1. Should the castle stay **Truth Castle**, or should each player name it?
2. Are Faith, Wisdom, Courage, and Knowledge the stat names you want, or is there a set closer to the book's own words?
3. Is this single-player on one device, or do you want a class leaderboard later?
4. Do you want music or sound, and if so what tone (hymn-adjacent, quiet ambient, or none in class)?
5. What are the book's titles for parts 12 and 13, and does the Hard Questions wing match parts 11–14?
6. Does the Ephesians 6 table in the book match the part mapping above, including the shared shield and helmet?
7. Which passages should verse completion actually drill, and may we receive them as KJV text with the blanks marked?
8. Will comeback scripts and the five word studies be supplied verbatim, and should the draft cards be deleted when they arrive rather than merged?
