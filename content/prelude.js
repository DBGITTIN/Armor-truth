/**
 * CONTENT PRELUDE
 * ----------------
 * Loaded before every other file in content/.
 * AOT_ITEM stamps each source item with libraryId:null and verified:false.
 * Do not set verified:true or a libraryId in source files.
 * The canonical library (content/library.json, or an imported JSON) overlays these.
 */
(function (root) {
  var data = root.AOT_DATA = root.AOT_DATA || {};
  data.items = data.items || [];
  data.parts = data.parts || [];
  data.rooms = data.rooms || [];
  data.visitors = data.visitors || [];
  data.capstones = data.capstones || [];
  data.defenseEnemies = data.defenseEnemies || [];
  data.stats = data.stats || [];

  root.AOT_ITEM = function item(fields) {
    if (!fields || typeof fields.id !== "string" || !fields.id) {
      throw new Error("Content item is missing a stable id");
    }
    if (fields.verified === true) {
      throw new Error(fields.id + " must stay verified:false in source");
    }
    if (fields.libraryId != null) {
      throw new Error(fields.id + " must keep libraryId null in source");
    }
    return Object.assign({
      libraryId: null,
      verified: false,
      draft: false,
      difficulty: 1
    }, fields);
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
