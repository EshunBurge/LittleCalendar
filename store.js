/* Little Calendar: settings storage. Both windows read and write the same saved settings. */
(function (g) {
  "use strict";
  const LC = g.LC;
  const KEY = "littleCalendar.v2";
  const OLD = "littleCalendar.v1";

  function migrate() {
    // Carry settings over from the first version of the app.
    try {
      const old = JSON.parse(localStorage.getItem(OLD));
      if (!old) return null;
      const out = {};
      Object.keys(LC.DEFAULTS).forEach((k) => { if (k in old) out[k] = old[k]; });
      if (old.preset === "custom") { out.theme = "custom"; out.accent = old.custom; }
      else if (old.preset && LC.THEMES[old.preset]) out.theme = old.preset;
      return out;
    } catch (e) { return null; }
  }

  LC.store = {
    exists() {
      try { return localStorage.getItem(KEY) !== null || localStorage.getItem(OLD) !== null; } catch (e) { return false; }
    },
    get() {
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
      if (!saved) saved = migrate() || {};
      return Object.assign({}, LC.DEFAULTS, saved);
    },
    set(patch) {
      const c = Object.assign(this.get(), patch);
      try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
      return c;
    },
    // Put every setting back to its default. To-dos are kept.
    reset() {
      const todos = this.get().todos;
      try { localStorage.setItem(KEY, JSON.stringify(Object.assign({}, LC.DEFAULTS, { todos }))); } catch (e) {}
    },
    onChange(fn) {
      g.addEventListener("storage", (e) => { if (e.key === KEY) fn(); });
    }
  };
})(window);
