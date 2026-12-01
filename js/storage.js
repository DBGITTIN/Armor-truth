(function (root) {
  var AOT = root.AOT = root.AOT || {};
  var SAVE_KEY = "aot-save-v1";
  var LIBRARY_KEY = "aot-library-v1";

  function read(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  AOT.storage = {
    load: function () { return read(SAVE_KEY); },
    write: function (save) { write(SAVE_KEY, save); },
    clear: function () { localStorage.removeItem(SAVE_KEY); },
    loadLibrary: function () { return read(LIBRARY_KEY); },
    writeLibrary: function (doc) { write(LIBRARY_KEY, doc); },
    clearLibrary: function () { localStorage.removeItem(LIBRARY_KEY); }
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
