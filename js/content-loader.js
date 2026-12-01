/**
 * Assembles content/*.js (works from disk via script tags) and overlays a
 * canonical library when one is available.
 * Order: imported library in localStorage, then content/library.json over HTTP.
 * Fetch is skipped on file:// because browsers block it. Use the ledger import.
 */
(function (root) {
  var AOT = root.AOT = root.AOT || {};

  function snapshot() {
    var data = root.AOT_DATA || {};
    var seen = {};
    var items = [];
    (data.items || []).forEach(function (item) {
      if (!item || !item.id || seen[item.id]) return;
      seen[item.id] = true;
      items.push(item);
    });
    return {
      parts: data.parts || [],
      stats: data.stats || [],
      mapping: data.mapping || { armor: [], rooms: [], pacing: {} },
      rooms: data.rooms || [],
      visitors: data.visitors || [],
      capstones: data.capstones || [],
      defenseEnemies: data.defenseEnemies || [],
      items: items
    };
  }

  async function bootContent() {
    var current = snapshot();
    var libraryState = { source: "none", report: null, error: "" };
    var stored = AOT.storage.loadLibrary();
    if (stored) {
      var imported = AOT.rules.applyLibrary(current, stored);
      if (imported.ok) {
        current = imported.data;
        libraryState = { source: "imported", report: imported.report, error: "" };
      } else {
        libraryState.error = imported.error;
      }
    }
    if (location.protocol !== "file:") {
      try {
        var response = await fetch("content/library.json", { cache: "no-store" });
        if (response.ok) {
          var doc = await response.json();
          var applied = AOT.rules.applyLibrary(current, doc);
          if (applied.ok) {
            current = applied.data;
            libraryState = { source: "content/library.json", report: applied.report, error: "" };
          } else {
            libraryState.error = applied.error;
          }
        }
      } catch (error) {
        libraryState.error = libraryState.error || "The library file could not be read.";
      }
    }
    AOT.content = current;
    AOT.libraryState = libraryState;
    return current;
  }

  AOT.bootContent = bootContent;
})(typeof globalThis !== "undefined" ? globalThis : this);
