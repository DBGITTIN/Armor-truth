# Guide

## Open the game

From this folder:

```bash
python3 -m http.server 8741
```

Then open [http://127.0.0.1:8741/](http://127.0.0.1:8741/).

The pages also open from disk (`file://`) because content is loaded with ordinary script tags, not `fetch`. The one exception is automatic loading of `content/library.json`, which needs HTTP. On disk, import that file from the Ledger screen instead.

Standalone drills, sharing the same bank and CSS:

- `standalone-quiz.html`
- `standalone-comeback.html`
- `standalone-matching.html`

There is no build step. Fonts are the OFL files in `fonts/` (Atkinson Hyperlegible and Fraunces). No CDN and no runtime dependencies.

Tests:

```bash
node --test tests/*.test.js
```

## File structure

```
index.html                     main game
standalone-*.html              single-mode drills
css/game.css                   shared layout
js/rules.js                    XP, tiers, armor, rooms, defense, library merge (no DOM)
js/content-loader.js           assembles content and overlays a library
js/game.js                     screens
js/challenges.js               the six drills
js/castle.js                   map and courtyard defense
js/sprites.js                  character, crest, locked castle
js/storage.js                  localStorage
js/dom.js                      element helper
content/                      all reviewable wording (see CONTENT_REVIEW.md)
tests/                        progression and content-schema tests
docs/                         this guide, the review notes, the generated index
```

`js/rules.js` is plain JavaScript that also runs under Node. Keep game rules there so they can be tested without a browser.

## How to add a question

1. Pick the file for the type: `content/quiz-a.js`, `quiz-b.js`, `quiz-c.js`, `comeback.js`, `matching.js`, `logic.js`, `design.js`, or `verses.js`.
2. Add an object with a new `id` that will never be reused. Use the helper already in that file (`add`, `q`, `card`, `pair`, or `verse`).
3. Set `part` (1–14), `sourceConcept`, `difficulty` (1–4), and `stat` (`faith`, `wisdom`, `courage`, or `knowledge`).
4. Do not set `verified: true` or a `libraryId` in source. The prelude rejects that.
5. Do not paste KJV sentences. A new memory verse belongs in `content/verses.js` with `text: "PENDING_LIBRARY"` until the library supplies the line.
6. Comeback cards and Greek/Hebrew glosses stay `draft: true` until the canonical wording replaces them.
7. Run `node --test tests/content-schema.test.js`. It checks unique ids, the unverified flag, draft markers, and a short list of prohibited phrasings.

Quiz shape:

```javascript
add({
  id: "quiz-p01-example-01",
  part: 1,
  sourceConcept: "law of non-contradiction",
  type: "quiz",
  stat: "wisdom",
  difficulty: 1,
  prompt: "Question text.",
  choices: ["Right", "Wrong", "Wrong", "Wrong"],
  answerIndex: 0,
  explanation: "One or two original sentences. Not a quotation from the book."
});
```

The game shuffles choices. `answerIndex` is the index in the array you wrote, not the letter the player sees.

## How to add a room

1. Add a rule in `content/mapping.js` under `mapping.rooms`: `id`, `part`, `minLevel`, `minPartCorrect`, `upgradeCosts` (three numbers, the first is 0), `practiceType`, `trainStat`, `wing`.
2. Add the name and paragraphs in `content/rooms.js` with the same `id`.
3. Optional: a visitor in `content/visitors.js` with `roomId` set to that id. Visitors appear at room level 3.
4. Give the room a place in `PLOTS` inside `js/castle.js` (`left` and `top` as percentages). A room without a plot still appears in the mobile list.

Unlocks are evaluated by `roomView` in `js/rules.js`: the castle must be open (level 2 or higher), the character level must reach `minLevel`, and that part must have enough unique correct answers.

Room levels:

- Level 1, free on unlock: practice the part, and replay it for half XP.
- Level 2: one permanent point in `trainStat`.
- Level 3: the counsel note, one hint token, and the visitor.

## Difficulty and pacing

All of the numbers live in `content/mapping.js` under `pacing`, except the XP formula default in `js/rules.js`.

- Experience to leave a level is `40 + 20 × level`. Level 1 needs 60. Cumulative experience to reach level 5 is 360. Set `pacing.xpToNext` to an object keyed by level to override individual steps.
- Correct answers score `xpByDifficulty` (30 / 40 / 52 / 66). Matching cards pay `matchXpRatio` (0.45). Replays pay `replayXpRatio` (0.5). Each stat point above 1 adds `statXpPerPoint` (2%) on cards tagged with that stat. The belt multiplies the result.
- Experience stops at the tier ceiling until that tier's trial is passed, so a player cannot skip ahead by hoarding points. The UI says when experience is held at the gate.
- Tiers: levels 1–5, 6–10, 11–15, 16–19, then 20 only after the final trial. Each tier row has `challengesRequired`, `questionCount`, and `passCount`.
- The final trial also requires `masteryPerPart` correct answers in every part (default 2).
- Level-up grants `skillPointsPerLevel` (2). Stats cap at `statCap` (8).
- At level 2 the castle opens and `foundationStones` (2) are granted, enough for the first room upgrade.
- Early tiers prefer easier cards: tier 1 draws difficulty 1–2, tier 2 up to 3, later tiers up to 4. If a filter is too tight, the selector relaxes so a round can still be built.
- Recent cards are down-weighted so a new draw is less likely to repeat the last 48 items. The shuffle uses a mulberry32 stream stored on the save (`seed`, `rngCount`).

Stat uses, besides the XP bonus:

- Wisdom 5: once per card, set aside one wrong option.
- Courage 5: a reckless comeback option is set aside.
- Knowledge 5: the source concept is shown before the answer.
- Faith feeds the defense suggestion only indirectly; the shield's retry is the faith-armor ability.

Defense numbers (`defenseGateHp`, `defensePath`, `defenseLeakDamage`) are in the same pacing object. Armor abilities and their cooldowns are in `abilityCatalog()` in `js/rules.js`.

## Saves

`localStorage` key `aot-save-v1` holds the contender: name, presentation (`male` or `female`), painted look id, cloak style (`cape` or `hooded`), cloak color, experience, stats, history, armor progress (derived from history), castle upgrades, stones, and the random seed. A save from before cloaks were layered migrates to a cape in royal blue. Export and import are on the You screen. Reset clears the save and keeps an imported library.

## Known limitations

- Verse completion does nothing until a library file replaces `PENDING_LIBRARY`. The drill explains that instead of faking a verse.
- Comeback cards, visitor scenes, and the five word glosses are drafts.
- Parts 12 and 13, their rooms, and several verse references are provisional.
- No accounts, no leaderboard, no audio.
- Defense is a light three-lane hold-the-gate, not a full tower-defense game.
- The contender is one of 14 painted looks in `assets/characters/layers/bodies/`. Cloak, helmet, and sabaton layers stack on that body. The save stores the preset id plus `cloakStyle` and `cloakColor`. Equipped armor is listed in the slot panel beside the portrait. The Helmet of Salvation and the Feet Shod with the Gospel of Peace are the only pieces drawn on the portrait, and only after they are earned. Hair shows until the helmet is earned. The hair-hide masks in the layer pack were white paint on a black field; the copies in `masks/hair-hide/` use that white as alpha, so the canvas `destination-out` step removes only the hair the helmet covers. The plate skirt is part of every Female body.
- Screenshot hook, not shown in the game: open `index.html?previewArmor=helmet,sabatons` to force those two layers on. `helmet` or `sabatons` can be used alone. `feet` is accepted as an alias for the sabatons.
- `file://` cannot auto-load `content/library.json`.
- The theology written here stops at the brief's Oneness position. Finer points from the book are absent until the library adds them.
- Explanations are original study lines for review. They are not a substitute for the study guide in class.
