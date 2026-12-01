/**
 * VERSE COMPLETION — REFERENCE PLACEHOLDERS ONLY
 * ----------------------------------------------
 * text is PENDING_LIBRARY. answers is empty. These cards are NOT playable.
 * Do not type KJV wording into this file. The canonical library replaces `text`
 * and fills `answers` (and optional `accepted`) by id.
 *
 * Expected library shape for a playable card:
 * {
 *   "id": "verse-eph-6-14",
 *   "libraryId": "…",
 *   "verified": true,
 *   "text": "<KJV sentence with ____ for each blank>",
 *   "answers": ["word"],
 *   "accepted": [["word", "alternate spelling"]],
 *   "explanation": "<library explanation>"
 * }
 *
 * Refs marked provisionalRef:true are suggested passages, not a confirmed book list.
 */
(function (root) {
  var item = root.AOT_ITEM;
  var data = root.AOT_DATA;
  function verse(fields) {
    fields.type = "verse";
    fields.stat = fields.stat || "knowledge";
    fields.text = "PENDING_LIBRARY";
    fields.answers = [];
    fields.blanks = [];
    fields.note = fields.note || "Reference only. Not playable until the canonical library replaces PENDING_LIBRARY.";
    data.items.push(item(fields));
  }

  verse({ id: "verse-eph-6-14", part: 1, difficulty: 1, sourceConcept: "Belt of Truth", ref: "Ephesians 6:14", provisionalRef: false });
  verse({ id: "verse-eph-6-15", part: 10, difficulty: 1, sourceConcept: "Feet of the Gospel of Peace", ref: "Ephesians 6:15", stat: "courage", provisionalRef: false });
  verse({ id: "verse-eph-6-16", part: 5, difficulty: 1, sourceConcept: "Shield of Faith", ref: "Ephesians 6:16", stat: "faith", provisionalRef: false });
  verse({ id: "verse-eph-6-17-helmet", part: 8, difficulty: 2, sourceConcept: "Helmet of Salvation", ref: "Ephesians 6:17", stat: "faith", provisionalRef: false, note: "Same reference also names the sword. Split or retarget in the library if the book teaches them from separate cards." });
  verse({ id: "verse-eph-6-17-sword", part: 6, difficulty: 2, sourceConcept: "Sword of the Spirit", ref: "Ephesians 6:17", provisionalRef: false, note: "Same reference as the helmet card. Wording still pending. Do not duplicate a quotation here." });
  verse({ id: "verse-eph-6-18", part: 11, difficulty: 2, sourceConcept: "prayer and doubt", ref: "Ephesians 6:18", stat: "faith", provisionalRef: true, note: "PROVISIONAL reference choice for the prayer theme. Confirm the book uses this verse." });
  verse({ id: "verse-col-2-9", part: 8, difficulty: 2, sourceConcept: "apostolic (Oneness) view of Jesus", ref: "Colossians 2:9", stat: "faith", provisionalRef: false });
  verse({ id: "verse-deut-6-4", part: 8, difficulty: 2, sourceConcept: "apostolic (Oneness) view of Jesus", ref: "Deuteronomy 6:4", stat: "faith", provisionalRef: true, note: "PROVISIONAL reference for the theme that God is one. Confirm before treating it as the book's memory verse." });
  verse({ id: "verse-acts-17-11", part: 6, difficulty: 1, sourceConcept: "Berean testing (Acts 17:11)", ref: "Acts 17:11", provisionalRef: false });
  verse({ id: "verse-gen-1-1", part: 2, difficulty: 1, sourceConcept: "The Beginning", ref: "Genesis 1:1", provisionalRef: true, note: "PROVISIONAL reference for a beginning. Confirm the book assigns this verse here." });
  verse({ id: "verse-john-1-1", part: 8, difficulty: 3, sourceConcept: "apostolic (Oneness) view of Jesus", ref: "John 1:1", stat: "faith", provisionalRef: true, note: "PROVISIONAL reference. Do not teach a second-god reading. Wording pending." });
  verse({ id: "verse-john-14-6", part: 1, difficulty: 2, sourceConcept: "taste vs. fact truth (Noyes)", ref: "John 14:6", stat: "wisdom", provisionalRef: true, note: "PROVISIONAL reference for truth as a claim about Jesus, not a taste." });
  verse({ id: "verse-rom-1-20", part: 3, difficulty: 3, sourceConcept: "F.I.R.S.T.", ref: "Romans 1:20", provisionalRef: true, note: "PROVISIONAL reference often tied to creation's witness. Confirm." });
  verse({ id: "verse-ps-19-1", part: 3, difficulty: 2, sourceConcept: "F.I.R.S.T.", ref: "Psalm 19:1", provisionalRef: true, note: "PROVISIONAL reference for the heavens as a witness. Confirm." });
  verse({ id: "verse-2tim-3-16", part: 6, difficulty: 2, sourceConcept: "Can we trust the Bible?", ref: "2 Timothy 3:16", provisionalRef: true, note: "PROVISIONAL reference for Scripture's place. Confirm. katartizo may or may not be the word the book discusses here." });
  verse({ id: "verse-isa-40-22", part: 2, difficulty: 3, sourceConcept: "F.I.R.S.T.", ref: "Isaiah 40:22", provisionalRef: true, note: "PROVISIONAL reference sometimes linked to stretched-out heavens. Confirm before use." });
  verse({ id: "verse-gen-2-7", part: 14, difficulty: 2, sourceConcept: "yatsar", ref: "Genesis 2:7", stat: "courage", provisionalRef: true, note: "PROVISIONAL reference for God forming a person. The yatsar gloss is still a draft." });
  verse({ id: "verse-rom-2-15", part: 4, difficulty: 2, sourceConcept: "syneidesis", ref: "Romans 2:15", stat: "wisdom", provisionalRef: true, note: "PROVISIONAL reference for conscience. The Greek gloss remains a draft." });
  verse({ id: "verse-1cor-15-3", part: 7, difficulty: 2, sourceConcept: "the resurrection", ref: "1 Corinthians 15:3-4", stat: "faith", provisionalRef: true, note: "PROVISIONAL reference for the resurrection claim. Confirm the range the book memorizes." });
  verse({ id: "verse-1pet-3-15", part: 10, difficulty: 2, sourceConcept: "sharing your faith", ref: "1 Peter 3:15", stat: "courage", provisionalRef: true, note: "PROVISIONAL reference for a ready, gentle reason. Wording pending." });
  verse({ id: "verse-heb-11-1", part: 5, difficulty: 2, sourceConcept: "meaning and suffering", ref: "Hebrews 11:1", stat: "faith", provisionalRef: true, note: "PROVISIONAL reference for faith under things not yet seen. Confirm." });
  verse({ id: "verse-isa-45-5", part: 8, difficulty: 3, sourceConcept: "apostolic (Oneness) view of Jesus", ref: "Isaiah 45:5", stat: "faith", provisionalRef: true, note: "PROVISIONAL reference for God alone being God. Confirm. Do not add a second-god gloss." });
})(typeof globalThis !== "undefined" ? globalThis : this);
