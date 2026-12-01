/**
 * MATCHING CARDS
 * --------------
 * Greek and Hebrew word cards are DRAFT GLOSSES.
 * Other cards are short original definitions for review, not book excerpts.
 * Keep definitions short so the memory board can show them.
 */
(function (root) {
  var item = root.AOT_ITEM;
  var data = root.AOT_DATA;
  function pair(fields) {
    fields.type = "match";
    fields.stat = fields.stat || "knowledge";
    data.items.push(item(fields));
  }
  function gloss(fields) {
    fields.draft = true;
    fields.difficulty = fields.difficulty || 2;
    if (fields.definition.indexOf("DRAFT GLOSS") !== 0) {
      throw new Error(fields.id + " word card must start with DRAFT GLOSS");
    }
    pair(fields);
  }

  gloss({ id: "match-emet", part: 1, sourceConcept: "emet", term: "emet", definition: "DRAFT GLOSS: Hebrew word for truth, often tied to what is firm. Replace with the book." });
  gloss({ id: "match-aletheia", part: 1, sourceConcept: "aletheia", term: "aletheia", definition: "DRAFT GLOSS: Greek word for truth. Book wording will replace this gloss." });
  gloss({ id: "match-katartizo", part: 6, sourceConcept: "katartizo", term: "katartizo", definition: "DRAFT GLOSS: Greek word for mending or equipping. Confirm the book's use." });
  gloss({ id: "match-syneidesis", part: 4, sourceConcept: "syneidesis", term: "syneidesis", definition: "DRAFT GLOSS: Greek word for conscience. Confirm the book's definition." });
  gloss({ id: "match-yatsar", part: 14, sourceConcept: "yatsar", term: "yatsar", definition: "DRAFT GLOSS: Hebrew word for forming or fashioning. Confirm the book's use." });

  pair({ id: "match-lnc", part: 1, difficulty: 1, sourceConcept: "law of non-contradiction", term: "Law of non-contradiction", definition: "A claim and its opposite cannot both be true in the same way." });
  pair({ id: "match-suicide", part: 1, difficulty: 1, sourceConcept: "suicide claims (Koukl)", term: "Suicide claim", definition: "A statement that defeats itself if it is treated as true." });
  pair({ id: "match-taste", part: 1, difficulty: 1, sourceConcept: "taste vs. fact truth (Noyes)", term: "Taste claim", definition: "A report of what someone prefers, not of what is the case." });
  pair({ id: "match-fact", part: 1, difficulty: 1, sourceConcept: "taste vs. fact truth (Noyes)", term: "Fact claim", definition: "A claim that something is the case, whether or not we like it." });
  pair({ id: "match-kalam", part: 2, difficulty: 1, sourceConcept: "Kalam cosmological argument", term: "Kalam argument", definition: "Whatever begins has a cause. The universe began. So it has a cause." });
  pair({ id: "match-first-f", part: 3, difficulty: 1, sourceConcept: "F.I.R.S.T.", term: "Fine-tuned", definition: "Nature's constants sit in a narrow range that permits life." });
  pair({ id: "match-first-i", part: 3, difficulty: 1, sourceConcept: "F.I.R.S.T.", term: "Intelligible", definition: "The universe can be understood by rational minds." });
  pair({ id: "match-first-r", part: 3, difficulty: 1, sourceConcept: "F.I.R.S.T.", term: "Running down", definition: "Usable energy in the cosmos is being spent." });
  pair({ id: "match-first-s", part: 3, difficulty: 1, sourceConcept: "F.I.R.S.T.", term: "Stretched-out heavens", definition: "The heavens are vast, and space has expanded." });
  pair({ id: "match-first-t", part: 3, difficulty: 1, sourceConcept: "F.I.R.S.T.", term: "Time had a beginning", definition: "The past of the universe is not an eternal, finished infinity." });
  pair({ id: "match-specified", part: 3, difficulty: 2, sourceConcept: "specified complexity", term: "Specified complexity", definition: "A pattern that is both improbable and matches a message." });
  pair({ id: "match-irreducible", part: 3, difficulty: 2, sourceConcept: "irreducible complexity (Behe, bacterial flagellum)", term: "Irreducible complexity", definition: "A team of parts whose function fails if core parts are removed." });
  pair({ id: "match-flagellum", part: 3, difficulty: 2, sourceConcept: "irreducible complexity (Behe, bacterial flagellum)", term: "Bacterial flagellum", definition: "Behe's example of a coordinated biological motor." });
  pair({ id: "match-gaps", part: 3, difficulty: 2, sourceConcept: "specified complexity", term: "God-of-the-gaps", definition: "Arguing from what we do not know, instead of from a real pattern." });
  pair({ id: "match-lennox", part: 3, difficulty: 3, sourceConcept: "Lennox on rational intelligibility", term: "Rational intelligibility", definition: "Lennox's question: why can minds decode the universe at all?" });
  pair({ id: "match-lewis", part: 4, difficulty: 1, sourceConcept: "C. S. Lewis's crooked line argument", term: "Crooked line", definition: "Lewis: you notice crooked only if you already know straight." });
  pair({ id: "match-nuremberg", part: 4, difficulty: 1, sourceConcept: "Nuremberg trials as moral law evidence", term: "Nuremberg lesson", definition: "Orders from a state did not excuse grave evil." });
  pair({ id: "match-plantinga", part: 1, difficulty: 4, sourceConcept: "Plantinga's evolutionary argument against naturalism", term: "Plantinga's EAAN", definition: "Unguided minds aimed only at survival undercut trust in reasoning." });
  pair({ id: "match-berean", part: 6, difficulty: 1, sourceConcept: "Berean testing (Acts 17:11)", term: "Berean testing", definition: "Examine a teaching by Scripture instead of only inheriting it." });
  pair({ id: "match-strobel", part: 6, difficulty: 1, sourceConcept: "Strobel and Wallace as testers", term: "Strobel", definition: "Named in this study as a tester of Christian claims." });
  pair({ id: "match-wallace", part: 6, difficulty: 1, sourceConcept: "Strobel and Wallace as testers", term: "Wallace", definition: "Named with Strobel as someone who investigated the claims." });
  pair({ id: "match-belt", part: 1, difficulty: 1, sourceConcept: "Armor of God (Ephesians 6)", term: "Belt of Truth", definition: "Armor piece mapped here to Part 1, Truth and Logic." });
  pair({ id: "match-breastplate", part: 4, difficulty: 1, sourceConcept: "Armor of God (Ephesians 6)", term: "Breastplate of Righteousness", definition: "Armor piece mapped here to Part 4, the moral law." });
  pair({ id: "match-feet", part: 10, difficulty: 1, sourceConcept: "Armor of God (Ephesians 6)", term: "Gospel of Peace", definition: "The feet, mapped here to Part 10, sharing your faith." });
  pair({ id: "match-shield", part: 5, difficulty: 2, sourceConcept: "Armor of God (Ephesians 6)", term: "Shield of Faith", definition: "Mapped here to suffering and to prayerful doubt." });
  pair({ id: "match-helmet", part: 8, difficulty: 2, sourceConcept: "Armor of God (Ephesians 6)", term: "Helmet of Salvation", definition: "Mapped here to who Jesus is and to the resurrection." });
  pair({ id: "match-sword", part: 6, difficulty: 1, sourceConcept: "Armor of God (Ephesians 6)", term: "Sword of the Spirit", definition: "The word of God, mapped here to trusting Scripture." });
  pair({ id: "match-oneness", part: 8, difficulty: 1, sourceConcept: "apostolic (Oneness) view of Jesus", term: "God is one", definition: "This study's apostolic claim: there is one true God." });
  pair({ id: "match-jesus", part: 8, difficulty: 1, sourceConcept: "apostolic (Oneness) view of Jesus", term: "Jesus is the one true God", definition: "Not a second god, and not a teacher only." });
  pair({ id: "match-col", part: 8, difficulty: 2, sourceConcept: "apostolic (Oneness) view of Jesus", term: "Colossians 2:9", definition: "Reference for the fullness of God dwelling in Jesus bodily." });
  pair({ id: "match-conscience", part: 4, difficulty: 1, sourceConcept: "syneidesis", term: "Conscience", definition: "The inner witness this study links to a real moral law." });
  pair({ id: "match-worldview", part: 12, difficulty: 2, sourceConcept: "worldviews", term: "Worldview", definition: "Provisional: the answers you live by on origin, morals, meaning, destiny." });
  pair({ id: "match-livability", part: 12, difficulty: 3, sourceConcept: "worldviews", term: "Livability", definition: "Provisional test: can you live the claim without borrowing what it denies?" });
  pair({ id: "match-respect", part: 12, difficulty: 2, sourceConcept: "worldviews and other faiths", term: "Respect", definition: "Honor the person without pretending every claim is the same." });
  pair({ id: "match-mercy", part: 13, difficulty: 2, sourceConcept: "judgment and mercy", term: "Mercy", definition: "Provisional: kindness that does not rename evil as good." });
  pair({ id: "match-dignity", part: 14, difficulty: 1, sourceConcept: "sex and identity", term: "Dignity", definition: "Worth every person has because God formed persons." });
  pair({ id: "match-body", part: 14, difficulty: 2, sourceConcept: "sex and identity", term: "The body", definition: "Part of the person in this study, not a costume that does not count." });
  pair({ id: "match-witness", part: 7, difficulty: 2, sourceConcept: "the resurrection", term: "Witness claim", definition: "The resurrection preached by people who said they had seen Jesus." });
  pair({ id: "match-peace", part: 10, difficulty: 1, sourceConcept: "sharing your faith", term: "Gospel of peace", definition: "Readiness to explain hope without aggression." });
  pair({ id: "match-prayer", part: 11, difficulty: 1, sourceConcept: "prayer and doubt", term: "Honest prayer", definition: "Telling God the truth, including the fact of a doubt." });
})(typeof globalThis !== "undefined" ? globalThis : this);
