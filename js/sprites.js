/**
 * Crest and locked-castle marks. Hero portraits are the painted presets
 * in assets/characters/presets/, not drawn here.
 */
(function (root) {
  var AOT = root.AOT = root.AOT || {};

  function node(markup) {
    var doc = new DOMParser().parseFromString(markup, "image/svg+xml");
    return document.importNode(doc.documentElement, true);
  }

  function crest() {
    return node(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 88" aria-hidden="true">' +
        '<path d="M12 34h56v36c0 8-12 16-28 16S12 78 12 70z" fill="#132848" stroke="#E6C98A" stroke-width="3"/>' +
        '<path d="M18 34V18l10 8 12-14 12 14 10-8v16" fill="#FF5C1C"/>' +
        '<path d="M40 46c6 0 8 8 2 14c-2 6-2 10-2 10s0-4-2-10c-6-6-4-14 2-14z" fill="#F6EDD9"/>' +
      "</svg>"
    );
  }

  function lockedCastle() {
    return node(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 140" aria-hidden="true">' +
        '<path d="M20 78h180v44H20z" fill="#13243f" stroke="#E6C98A"/>' +
        '<path d="M34 78V48h28v30M94 78V36h32v42M158 78V48h28v30" fill="#1c3558" stroke="#E6C98A"/>' +
        '<path d="M108 92h16v30h-16z" fill="#0A1628"/>' +
        '<circle cx="110" cy="58" r="10" fill="none" stroke="#FF5C1C" stroke-width="3"/>' +
        '<path d="M110 52v8" stroke="#FF5C1C" stroke-width="3"/>' +
      "</svg>"
    );
  }

  AOT.sprites = { crest: crest, lockedCastle: lockedCastle };
})(typeof globalThis !== "undefined" ? globalThis : this);
