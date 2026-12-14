/* Little Calendar: shared widget code. Used by the app and by the website demo. */
(function (g) {
  "use strict";
  const LC = (g.LC = {});

  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  LC.MONTHS = MONTHS;

  // adj = size correction so every font looks about the same size.
  LC.FONTS = {
    jersey: { label: "Soft pixel", css: '"Jersey 15"', dw: 400, tw: 400, adj: 1.3 },
    terminal: { label: "Retro terminal", css: '"VT323"', dw: 400, tw: 400, adj: 1.35 },
    blocky: { label: "Blocky pixel", css: '"Silkscreen"', dw: 700, tw: 700, adj: 0.8 },
    clean: { label: "Clean", css: '"Figtree"', dw: 800, tw: 700, adj: 1 },
    rounded: { label: "Rounded", css: '"Fredoka"', dw: 700, tw: 600, adj: 1 },
    mono: { label: "Mono", css: '"JetBrains Mono"', dw: 700, tw: 500, adj: 0.85 },
    serif: { label: "Serif", css: '"Fraunces"', dw: 700, tw: 500, adj: 1 },
    hand: { label: "Handwritten", css: '"Caveat"', dw: 700, tw: 500, adj: 1.25 }
  };

  LC.THEMES = {
    lavender: { label: "Lavender", h: 277, special: true },
    rose: { label: "Rose", h: 340 },
    sky: { label: "Sky", h: 205 },
    mint: { label: "Mint", h: 150 },
    peach: { label: "Peach", h: 25 },
    lemon: { label: "Lemon", h: 48 },
    graphite: { label: "Graphite", h: 240, k: 0 }
  };

  LC.WIDTHS = { compact: 11.5, normal: 13.375, wide: 16.5 };

  LC.ZONES = [
    ["America/New_York", "New York"], ["America/Chicago", "Chicago"], ["America/Denver", "Denver"],
    ["America/Los_Angeles", "Los Angeles"], ["America/Sao_Paulo", "Sao Paulo"], ["Europe/London", "London"],
    ["Europe/Paris", "Paris"], ["Africa/Lagos", "Lagos"], ["Asia/Dubai", "Dubai"], ["Asia/Kolkata", "Mumbai"],
    ["Asia/Shanghai", "Shanghai"], ["Asia/Tokyo", "Tokyo"], ["Australia/Sydney", "Sydney"], ["Pacific/Auckland", "Auckland"], ["UTC", "UTC"]
  ];

  LC.DEFAULTS = {
    // look
    theme: "lavender", accent: "#C079FF", mode: "light",
    textColorOn: false, textColor: "#2E1A52", bgColorOn: false, bgColor: "#F3E6FF",
    bgStyle: "gradient", card: true,
    numberFont: "jersey", textFont: "clean",
    scale: 100, width: "normal", numSize: 100, radius: 22, borderW: 2, opacity: 100,
    // show
    showTitle: true, name: "Little Calendar",
    greeting: false, yourName: "",
    showNote: false, note: "Be kind to yourself",
    showDate: true, showWeekday: false, monthStyle: "long", showYear: false, dateOrder: "dayFirst",
    showTime: true, hour24: false, showSeconds: false, showAmPm: true,
    clock2: false, clock2Label: "Tokyo", clock2Zone: "Asia/Tokyo",
    grid: false, weekStart: "sun",
    countdown: false, countLabel: "Winter break", countDate: "",
    showTodos: true, hideDone: false, todoMax: 6, todos: [],
    // window (app only)
    alwaysOnTop: false, openAtLogin: false, lock: false, hotkey: false
  };

  // ---------- looks: ready-made styles, one click each ----------
  // A look only changes colors, fonts and shape. Size, what is shown and the window settings stay as they are.
  const LOOK_BASE = {
    theme: "lavender", accent: "#C079FF", mode: "light",
    textColorOn: false, textColor: "#2E1A52", bgColorOn: false, bgColor: "#F3E6FF",
    bgStyle: "gradient", card: true, numberFont: "jersey", textFont: "clean",
    radius: 22, borderW: 2, opacity: 100
  };
  LC.LOOKS = {
    classic: { label: "Lavender classic", swatch: ["#F3E6FF", "#C079FF"], patch: {} },
    arcade: { label: "Arcade night", swatch: ["#2A0F2E", "#FF4FD8"], patch: { theme: "custom", accent: "#FF4FD8", mode: "dark", numberFont: "blocky", textFont: "mono", bgStyle: "grid", radius: 6, borderW: 4 } },
    matcha: { label: "Matcha desk", swatch: ["#DDF7E8", "#43B581"], patch: { theme: "mint", numberFont: "rounded", textFont: "rounded", bgStyle: "dots", radius: 30 } },
    paper: { label: "Paper and ink", swatch: ["#FAF3E3", "#3A2A1A"], patch: { theme: "graphite", numberFont: "serif", textFont: "serif", bgStyle: "solid", card: false, radius: 10, borderW: 1, bgColorOn: true, bgColor: "#FAF3E3", textColorOn: true, textColor: "#3A2A1A" } },
    sunset: { label: "Sunset", swatch: ["#FFE3CF", "#FF9A5C"], patch: { theme: "peach", numberFont: "clean", textFont: "clean", radius: 32 } },
    terminal: { label: "Green terminal", swatch: ["#07140E", "#33FF99"], patch: { theme: "custom", accent: "#33FF99", mode: "dark", numberFont: "terminal", textFont: "terminal", bgStyle: "solid", card: false, radius: 4, bgColorOn: true, bgColor: "#07140E", textColorOn: true, textColor: "#9CFFC9" } },
    ocean: { label: "Ocean glass", swatch: ["#10283F", "#5CB8FF"], patch: { theme: "sky", mode: "dark", numberFont: "clean", textFont: "clean", opacity: 85, radius: 28 } },
    sketch: { label: "Sketchbook", swatch: ["#FFF7C2", "#B8860B"], patch: { theme: "lemon", numberFont: "hand", textFont: "hand", bgStyle: "dots", radius: 18 } },
    rose: { label: "Rose quartz", swatch: ["#FFE6EE", "#D6457A"], patch: { theme: "rose", numberFont: "serif", textFont: "clean", bgStyle: "gradient", radius: 40, borderW: 1 } }
  };
  LC.lookPatch = function (key) {
    const l = LC.LOOKS[key];
    return l ? Object.assign({}, LOOK_BASE, l.patch) : {};
  };

  // ---------- color ----------
  const hsl = (h, s, l) => `hsl(${h},${Math.round(s)}%,${l}%)`;

  function hexToHsl(hex) {
    const n = parseInt(String(hex).replace("#", ""), 16) || 0;
    const r = (n >> 16) / 255, gg = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const max = Math.max(r, gg, b), min = Math.min(r, gg, b), d = max - min;
    const l = (max + min) / 2;
    let h = 0;
    if (d) {
      if (max === r) h = ((gg - b) / d) % 6;
      else if (max === gg) h = (b - r) / d + 2;
      else h = (r - gg) / d + 4;
    }
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    return { h: Math.round((h * 60 + 360) % 360), s: s * 100, l: l * 100 };
  }

  LC.systemDark = function () {
    return !!(g.matchMedia && g.matchMedia("(prefers-color-scheme: dark)").matches);
  };

  LC.themeVars = function (cfg, systemDark) {
    const dark = cfg.mode === "dark" || (cfg.mode === "auto" && systemDark);
    let h, k = 1, special = false;
    if (cfg.theme === "custom") {
      const p = hexToHsl(cfg.accent);
      h = p.h;
      k = Math.min(1, Math.max(0.3, p.s / 80));
    } else {
      const t = LC.THEMES[cfg.theme] || LC.THEMES.lavender;
      h = t.h;
      k = t.k === undefined ? 1 : t.k;
      special = !!t.special;
    }
    const S = (n) => n * k;
    let v;
    if (!dark) {
      v = special
        ? { o1: "#F3E6FF", o2: "#E0BDFF", bd: "#C079FF", inn: "#FFF1F8", ib: "#E5B3EA", st: "#7B3FC4", ink: "#2E1A52" }
        : { o1: hsl(h, S(100), 95), o2: hsl(h, S(100), 87), bd: hsl(h, S(100), 74), inn: hsl(h, S(100), 97),
            ib: hsl(h, S(60), 82), st: hsl(h, S(55), 38), ink: hsl(h, S(50), 16) };
      v.pill = "rgba(255,255,255,.78)";
      v.field = "#FFFFFF";
    } else {
      v = { o1: hsl(h, S(35), 22), o2: hsl(h, S(35), 14), bd: hsl(h, S(55), 52), inn: hsl(h, S(30), 11),
            ib: hsl(h, S(28), 30), st: hsl(h, S(85), 76), ink: hsl(h, S(25), 93) };
      v.pill = "rgba(0,0,0,.35)";
      v.field = hsl(h, S(25), 17);
    }
    if (cfg.textColorOn) v.ink = cfg.textColor;
    if (cfg.bgColorOn) { v.o1 = cfg.bgColor; v.o2 = cfg.bgColor; }
    return v;
  };

  LC.apply = function (root, cfg) {
    const t = LC.themeVars(cfg, LC.systemDark());
    const s = root.style;
    s.setProperty("--o1", t.o1); s.setProperty("--o2", t.o2); s.setProperty("--bd", t.bd);
    s.setProperty("--in", t.inn); s.setProperty("--ib", t.ib); s.setProperty("--st", t.st);
    s.setProperty("--ink", t.ink); s.setProperty("--pill", t.pill); s.setProperty("--field", t.field);
    const df = LC.FONTS[cfg.numberFont] || LC.FONTS.jersey;
    const tf = LC.FONTS[cfg.textFont] || LC.FONTS.clean;
    const fall = ',system-ui,"Segoe UI",Arial,sans-serif';
    s.setProperty("--dfont", df.css + fall); s.setProperty("--dw", df.dw);
    s.setProperty("--dadj", String(df.adj * cfg.numSize / 100));
    s.setProperty("--tfont", tf.css + fall); s.setProperty("--tw", tf.tw);
    s.setProperty("--tadj", String(tf.adj));
    s.setProperty("--w", String(LC.WIDTHS[cfg.width] || 13.375));
    s.setProperty("--rad", (cfg.radius / 16) + "em");
    s.setProperty("--bw", cfg.borderW + "px");
    s.fontSize = (16 * cfg.scale / 100) + "px";
    s.opacity = String(cfg.opacity / 100);
    ["gradient", "solid", "dots", "grid"].forEach((n) => root.classList.toggle("bg-" + n, cfg.bgStyle === n));
    root.classList.toggle("nocard", !cfg.card);
  };

  // ---------- building the widget ----------
  LC.mount = function (root, opts) {
    opts = opts || {};
    root.classList.add("lc");
    root.innerHTML =
      '<div class="lc-title"><span class="lc-titletext"></span></div>' +
      '<div class="lc-body">' +
      '<div class="lc-greet"></div>' +
      '<div class="lc-date"><div class="lc-wd"></div><div class="lc-day"></div><div class="lc-mon"></div></div>' +
      '<div class="lc-time"></div>' +
      '<div class="lc-clock2"><span class="lc-c2l"></span><span class="lc-c2t"></span></div>' +
      '<div class="lc-grid" role="grid" aria-label="This month"></div>' +
      '<div class="lc-count"><b></b><span></span></div>' +
      '<div class="lc-note"></div>' +
      '<div class="lc-todo"><ul class="lc-todos"></ul>' +
      '<form class="lc-add" autocomplete="off"><input type="text" maxlength="40" placeholder="+ Add a to-do" aria-label="Add a to-do"></form></div>' +
      "</div>" +
      // The settings button lives on the widget itself, so it stays reachable even when the title is hidden.
      (opts.gear
        ? '<button type="button" class="lc-gear" aria-label="Settings" title="Settings"><i></i><i></i><i></i></button>'
        : '<span class="lc-gear dots"><i></i><i></i><i></i></span>');
    const q = (c) => root.querySelector(c);
    root._lc = {
      opts, cfg: null,
      el: {
        title: q(".lc-title"), titleText: q(".lc-titletext"), greet: q(".lc-greet"), date: q(".lc-date"),
        wd: q(".lc-wd"), day: q(".lc-day"), mon: q(".lc-mon"), time: q(".lc-time"), clock2: q(".lc-clock2"),
        c2l: q(".lc-c2l"), c2t: q(".lc-c2t"), grid: q(".lc-grid"), count: q(".lc-count"), note: q(".lc-note"),
        todo: q(".lc-todo"), todos: q(".lc-todos"), add: q(".lc-add"), input: q(".lc-add input"), gear: q(".lc-gear")
      }
    };
    const st = root._lc;
    if (opts.gear && opts.onGear) st.el.gear.addEventListener("click", opts.onGear);
    st.el.add.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = st.el.input.value.trim();
      const list = (st.cfg.todos || []).slice();
      if (!v || list.length >= st.cfg.todoMax) return;
      list.push({ t: v, d: false });
      st.el.input.value = "";
      commit(root, list);
      if (!st.el.add.hidden) st.el.input.focus();
    });
  };

  function commit(root, list) {
    const st = root._lc;
    st.cfg.todos = list;
    if (st.opts.onTodos) st.opts.onTodos(list);
    LC.render(root, st.cfg);
  }

  function startEdit(root, i, textEl) {
    const st = root._lc;
    const input = document.createElement("input");
    input.type = "text"; input.className = "edit"; input.maxLength = 40;
    input.value = st.cfg.todos[i].t;
    input.setAttribute("aria-label", "Edit to-do");
    textEl.replaceWith(input);
    input.focus(); input.select();
    let done = false;
    const finish = (ok) => {
      if (done) return;
      done = true;
      const list = st.cfg.todos.map((x) => Object.assign({}, x));
      const v = input.value.trim();
      if (ok && v) list[i].t = v;
      else if (ok && !v) list.splice(i, 1);
      commit(root, list);
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") finish(true);
      if (e.key === "Escape") finish(false);
    });
    input.addEventListener("blur", () => finish(true));
  }

  function renderTodos(root) {
    const st = root._lc, cfg = st.cfg, ul = st.el.todos;
    ul.textContent = "";
    (cfg.todos || []).forEach((item, i) => {
      if (cfg.hideDone && item.d) return;
      const li = document.createElement("li");
      const check = document.createElement("button");
      check.type = "button";
      check.className = "lc-check" + (item.d ? " done" : "");
      check.setAttribute("role", "checkbox");
      check.setAttribute("aria-checked", String(!!item.d));
      check.setAttribute("aria-label", item.t);
      check.addEventListener("click", () => {
        const list = cfg.todos.map((x) => Object.assign({}, x));
        list[i].d = !list[i].d;
        commit(root, list);
      });
      const text = document.createElement("span");
      text.className = "lc-txt" + (item.d ? " done" : "");
      text.textContent = item.t;
      text.title = "Double-click to edit";
      text.addEventListener("dblclick", () => startEdit(root, i, text));
      const del = document.createElement("button");
      del.type = "button"; del.className = "lc-del"; del.textContent = "×";
      del.setAttribute("aria-label", "Delete " + item.t);
      del.addEventListener("click", () => {
        const list = cfg.todos.map((x) => Object.assign({}, x));
        list.splice(i, 1);
        commit(root, list);
      });
      li.append(check, text, del);
      ul.appendChild(li);
    });
    st.el.add.hidden = (cfg.todos || []).length >= cfg.todoMax;
  }

  function renderGrid(root, now) {
    const st = root._lc, cfg = st.cfg, grid = st.el.grid;
    const key = now.getFullYear() + "-" + now.getMonth() + "-" + now.getDate() + cfg.weekStart;
    if (grid.dataset.key === key) return;
    grid.dataset.key = key;
    grid.textContent = "";
    const mon = cfg.weekStart === "mon";
    const heads = mon ? ["M", "T", "W", "T", "F", "S", "S"] : ["S", "M", "T", "W", "T", "F", "S"];
    heads.forEach((h) => { const c = document.createElement("span"); c.className = "h"; c.textContent = h; grid.appendChild(c); });
    const first = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
    const lead = mon ? (first + 6) % 7 : first;
    const total = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    for (let i = 0; i < lead; i++) grid.appendChild(document.createElement("span"));
    for (let d = 1; d <= total; d++) {
      const c = document.createElement("span");
      c.className = "d" + (d === now.getDate() ? " today" : "");
      c.textContent = d;
      grid.appendChild(c);
    }
  }

  function fmtTime(date, cfg, zone) {
    const o = { hour: cfg.hour24 ? "2-digit" : "numeric", minute: "2-digit", hour12: !cfg.hour24 };
    if (cfg.showSeconds) o.second = "2-digit";
    if (zone) o.timeZone = zone;
    let s;
    try { s = new Intl.DateTimeFormat("en-US", o).format(date); } catch (e) { s = date.toLocaleTimeString(); }
    if (!cfg.hour24 && !cfg.showAmPm) s = s.replace(/\s?[AP]M$/i, "");
    return s;
  }

  function setText(el, v) { if (el.textContent !== v) el.textContent = v; }

  // Updates the clock-driven parts. Cheap, so it runs every second.
  LC.tick = function (root) {
    const st = root._lc;
    if (!st || !st.cfg) return;
    const cfg = st.cfg, e = st.el, now = new Date();
    setText(e.day, String(now.getDate()));
    setText(e.wd, DAYS[now.getDay()]);
    let m = MONTHS[now.getMonth()];
    if (cfg.monthStyle === "short") m = m.slice(0, 3);
    if (cfg.monthStyle === "upper") m = m.toUpperCase();
    setText(e.mon, m + (cfg.showYear ? " " + now.getFullYear() : ""));
    setText(e.time, fmtTime(now, cfg));
    if (cfg.clock2) {
      setText(e.c2l, cfg.clock2Label || "");
      setText(e.c2t, fmtTime(now, cfg, cfg.clock2Zone));
    }
    if (cfg.greeting) {
      const h = now.getHours();
      const g1 = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
      setText(e.greet, g1 + (cfg.yourName ? ", " + cfg.yourName : ""));
    }
    if (cfg.grid) renderGrid(root, now);
    if (cfg.countdown) {
      const b = e.count.querySelector("b"), sp = e.count.querySelector("span");
      const parts = String(cfg.countDate || "").split("-").map(Number);
      if (parts.length === 3 && parts[0]) {
        const target = new Date(parts[0], parts[1] - 1, parts[2]);
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const n = Math.round((target - today) / 864e5);
        const label = cfg.countLabel || "the day";
        if (n > 0) { setText(b, String(n)); setText(sp, (n === 1 ? "day until " : "days until ") + label); }
        else if (n === 0) { setText(b, "★"); setText(sp, label + " is today!"); }
        else { setText(b, String(-n)); setText(sp, (n === -1 ? "day since " : "days since ") + label); }
        e.count.dataset.ok = "1";
      } else {
        e.count.dataset.ok = "";
      }
    }
  };

  LC.render = function (root, cfg) {
    const st = root._lc;
    st.cfg = cfg;
    const e = st.el;
    LC.apply(root, cfg);
    e.title.hidden = !cfg.showTitle;
    root.classList.toggle("notitle", !cfg.showTitle);
    setText(e.titleText, cfg.name || "Little Calendar");
    e.greet.hidden = !cfg.greeting;
    e.date.hidden = !cfg.showDate;
    e.wd.hidden = !cfg.showWeekday;
    e.mon.style.order = cfg.dateOrder === "monthFirst" ? "-1" : "1";
    e.time.hidden = !cfg.showTime;
    e.clock2.hidden = !cfg.clock2;
    e.grid.hidden = !cfg.grid;
    e.count.hidden = !(cfg.countdown && cfg.countDate);
    e.note.hidden = !(cfg.showNote && String(cfg.note || "").trim());
    setText(e.note, cfg.note || "");
    e.todo.hidden = !cfg.showTodos;
    root.classList.toggle("locked", !!cfg.lock);
    LC.tick(root);
    e.count.hidden = !(cfg.countdown && e.count.dataset.ok === "1");
    renderTodos(root);
    // dashed divider only when something sits above the to-dos
    const above = !e.greet.hidden || !e.date.hidden || !e.time.hidden || !e.clock2.hidden || !e.grid.hidden || !e.count.hidden || !e.note.hidden;
    e.todo.classList.toggle("lead", above);
  };

  // Keeps the clock moving and follows the system light/dark setting.
  LC.run = function (root, getCfg) {
    setInterval(() => LC.tick(root), 1000);
    if (g.matchMedia) {
      const mq = g.matchMedia("(prefers-color-scheme: dark)");
      const f = () => { if (getCfg().mode === "auto") LC.render(root, getCfg()); };
      if (mq.addEventListener) mq.addEventListener("change", f);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
