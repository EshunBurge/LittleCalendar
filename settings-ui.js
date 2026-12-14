/* Little Calendar: the settings list and the form that draws it.
   Add a field here and it shows up in the app and on the website. */
(function (g) {
  "use strict";
  const LC = g.LC;

  const opt = (obj) => Object.keys(obj).map((k) => [k, obj[k].label]);
  const on = (key) => (c) => !!c[key];

  LC.SCHEMA = [
    {
      tab: "Look",
      groups: [
        {
          title: "Looks",
          fields: [
            { type: "looks", label: "Start from a ready-made look, then adjust anything below." }
          ]
        },
        {
          title: "Colors",
          fields: [
            { type: "themes", key: "theme", label: "Theme" },
            { type: "select", key: "mode", label: "Light or dark", options: [["light", "Light"], ["dark", "Dark"], ["auto", "Match my system"]] },
            { type: "coloropt", key: "textColor", onKey: "textColorOn", label: "Custom text color" },
            { type: "coloropt", key: "bgColor", onKey: "bgColorOn", label: "Custom background color" },
            { type: "select", key: "bgStyle", label: "Background", options: [["gradient", "Gradient"], ["solid", "Solid"], ["dots", "Dots"], ["grid", "Grid"]] },
            { type: "toggle", key: "card", label: "Show the inner card" }
          ]
        },
        {
          title: "Fonts",
          fields: [
            { type: "select", key: "numberFont", label: "Date, time and title font", options: opt(LC.FONTS), fontPreview: true },
            { type: "select", key: "textFont", label: "Text font", options: opt(LC.FONTS), fontPreview: true }
          ]
        },
        {
          title: "Size and shape",
          fields: [
            { type: "range", key: "scale", label: "Overall size", min: 70, max: 170, step: 5, unit: "%" },
            { type: "range", key: "numSize", label: "Date and time size", min: 70, max: 140, step: 5, unit: "%" },
            { type: "select", key: "width", label: "Width", options: [["compact", "Compact"], ["normal", "Normal"], ["wide", "Wide"]] },
            { type: "range", key: "radius", label: "Corner roundness", min: 0, max: 36, step: 1, unit: "" },
            { type: "range", key: "borderW", label: "Border thickness", min: 0, max: 6, step: 1, unit: " px" },
            { type: "range", key: "opacity", label: "Opacity", min: 40, max: 100, step: 5, unit: "%" }
          ]
        }
      ]
    },
    {
      tab: "Show",
      groups: [
        {
          title: "Title",
          fields: [
            { type: "toggle", key: "showTitle", label: "Show the title" },
            { type: "text", key: "name", label: "Title text", max: 20, when: on("showTitle") }
          ]
        },
        {
          title: "Greeting",
          fields: [
            { type: "toggle", key: "greeting", label: "Show a greeting" },
            { type: "text", key: "yourName", label: "Your name", max: 16, placeholder: "Optional", when: on("greeting") }
          ]
        },
        {
          title: "Note",
          fields: [
            { type: "toggle", key: "showNote", label: "Show a note" },
            { type: "text", key: "note", label: "Your note", max: 40, placeholder: "A reminder, a motto, anything", when: on("showNote") }
          ]
        },
        {
          title: "Date",
          fields: [
            { type: "toggle", key: "showDate", label: "Show the date" },
            { type: "toggle", key: "showWeekday", label: "Show the weekday", when: on("showDate") },
            { type: "select", key: "monthStyle", label: "Month", options: [["long", "December"], ["short", "Dec"], ["upper", "DECEMBER"]], when: on("showDate") },
            { type: "toggle", key: "showYear", label: "Show the year", when: on("showDate") },
            { type: "select", key: "dateOrder", label: "Order", options: [["dayFirst", "Day, then month"], ["monthFirst", "Month, then day"]], when: on("showDate") }
          ]
        },
        {
          title: "Time",
          fields: [
            { type: "toggle", key: "showTime", label: "Show the time" },
            { type: "toggle", key: "hour24", label: "24-hour clock", when: on("showTime") },
            { type: "toggle", key: "showAmPm", label: "Show AM or PM", when: (c) => c.showTime && !c.hour24 },
            { type: "toggle", key: "showSeconds", label: "Show seconds", when: on("showTime") }
          ]
        },
        {
          title: "Second clock",
          fields: [
            { type: "toggle", key: "clock2", label: "Show a second time zone" },
            { type: "select", key: "clock2Zone", label: "Time zone", options: LC.ZONES, when: on("clock2"), syncLabel: "clock2Label" },
            { type: "text", key: "clock2Label", label: "Label", max: 12, when: on("clock2") }
          ]
        },
        {
          title: "Month calendar",
          fields: [
            { type: "toggle", key: "grid", label: "Show this month" },
            { type: "select", key: "weekStart", label: "Week starts on", options: [["sun", "Sunday"], ["mon", "Monday"]], when: on("grid") }
          ]
        },
        {
          title: "Countdown",
          fields: [
            { type: "toggle", key: "countdown", label: "Count down to a day" },
            { type: "text", key: "countLabel", label: "What is it?", max: 18, when: on("countdown") },
            { type: "date", key: "countDate", label: "Date", when: on("countdown") }
          ]
        },
        {
          title: "To-dos",
          fields: [
            { type: "toggle", key: "showTodos", label: "Show the to-do list" },
            { type: "select", key: "todoMax", label: "Most items", options: [[3, "3"], [4, "4"], [5, "5"], [6, "6"], [8, "8"], [10, "10"]], number: true, when: on("showTodos") },
            { type: "toggle", key: "hideDone", label: "Hide checked items", when: on("showTodos") },
            { type: "note", text: "Add, check off, edit (double-click) and delete to-dos right on the widget.", when: on("showTodos") }
          ]
        }
      ]
    },
    {
      tab: "Window",
      desktop: true,
      groups: [
        {
          title: "Behavior",
          fields: [
            { type: "toggle", key: "alwaysOnTop", label: "Keep on top of other windows" },
            { type: "toggle", key: "openAtLogin", label: "Start when I sign in" },
            { type: "toggle", key: "lock", label: "Lock position (can't be dragged)" },
            { type: "toggle", key: "hotkey", label: "Show or hide with Ctrl or Cmd + Shift + L" }
          ]
        },
        {
          title: "Position",
          fields: [
            { type: "buttons", label: "Move to a corner", buttons: [["tl", "Top left"], ["tr", "Top right"], ["bl", "Bottom left"], ["br", "Bottom right"]] }
          ]
        },
        {
          title: "App",
          fields: [
            { type: "buttons", label: "", buttons: [["reset", "Reset all settings", "confirm"], ["quit", "Quit Little Calendar", "danger"]] }
          ]
        }
      ]
    }
  ];

  // Builds the form into `container`. store = { get(), set(patch), reset() }.
  // hooks = { onChange(), action(name) }. opts.desktop shows the Window tab.
  LC.buildSettings = function (container, store, hooks, opts) {
    opts = opts || {};
    container.classList.add("lcs");
    container.textContent = "";
    const tabs = document.createElement("div");
    tabs.className = "lcs-tabs";
    tabs.setAttribute("role", "tablist");
    const panes = [];
    const rows = [];
    let uid = 0;

    const el = (tag, cls, text) => {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text !== undefined) e.textContent = text;
      return e;
    };
    const change = (patch) => {
      store.set(patch);
      if (hooks.onChange) hooks.onChange();
      refresh();
    };

    function field(f) {
      const row = el("div", "lcs-row " + f.type);
      const id = "lcs-" + ++uid;
      const cfg = store.get();
      if (f.type === "toggle") {
        const lab = el("label", "lcs-toggle");
        const inp = el("input"); inp.type = "checkbox"; inp.id = id; inp.checked = !!cfg[f.key];
        inp.addEventListener("change", () => change({ [f.key]: inp.checked }));
        const sw = el("span", "lcs-sw");
        lab.append(inp, sw, el("span", "lcs-lbl", f.label));
        row.appendChild(lab);
        row.sync = () => { inp.checked = !!store.get()[f.key]; };
      } else if (f.type === "select") {
        const lab = el("label", "lcs-lbl", f.label); lab.htmlFor = id;
        const sel = el("select"); sel.id = id;
        f.options.forEach(([v, t]) => {
          const o = el("option", "", t); o.value = String(v);
          if (f.fontPreview) o.style.fontFamily = LC.FONTS[v].css + ",system-ui,sans-serif";
          sel.appendChild(o);
        });
        sel.value = String(cfg[f.key]);
        sel.addEventListener("change", () => {
          const v = f.number ? Number(sel.value) : sel.value;
          const patch = { [f.key]: v };
          if (f.syncLabel) {
            const z = LC.ZONES.find((x) => x[0] === v);
            if (z) patch[f.syncLabel] = z[1];
          }
          change(patch);
          if (f.syncLabel) rows.forEach((r) => r.sync && r.sync());
        });
        row.append(lab, sel);
        row.sync = () => { sel.value = String(store.get()[f.key]); };
      } else if (f.type === "range") {
        const lab = el("label", "lcs-lbl"); lab.htmlFor = id;
        const val = el("span", "lcs-val");
        lab.append(document.createTextNode(f.label), val);
        const r = el("input"); r.type = "range"; r.id = id;
        r.min = f.min; r.max = f.max; r.step = f.step; r.value = cfg[f.key];
        const show = () => { val.textContent = r.value + (f.unit || ""); };
        show();
        r.addEventListener("input", () => { show(); change({ [f.key]: Number(r.value) }); });
        row.append(lab, r);
        row.sync = () => { r.value = store.get()[f.key]; show(); };
      } else if (f.type === "text" || f.type === "date") {
        const lab = el("label", "lcs-lbl", f.label); lab.htmlFor = id;
        const inp = el("input"); inp.type = f.type; inp.id = id; inp.value = cfg[f.key] || "";
        if (f.max) inp.maxLength = f.max;
        if (f.placeholder) inp.placeholder = f.placeholder;
        inp.addEventListener("input", () => change({ [f.key]: inp.value.trim() }));
        row.append(lab, inp);
        row.sync = () => { if (document.activeElement !== inp) inp.value = store.get()[f.key] || ""; };
      } else if (f.type === "themes") {
        const lab = el("span", "lcs-lbl", f.label);
        const sw = el("div", "lcs-swatches");
        Object.keys(LC.THEMES).forEach((k) => {
          const b = el("button", "lcs-swatch"); b.type = "button"; b.dataset.k = k;
          b.title = LC.THEMES[k].label; b.setAttribute("aria-label", LC.THEMES[k].label);
          const t = LC.themeVars({ theme: k, mode: "light" }, false);
          b.style.background = "linear-gradient(135deg," + t.o1 + "," + t.o2 + ")";
          b.style.borderColor = t.bd;
          b.addEventListener("click", () => change({ theme: k }));
          sw.appendChild(b);
        });
        const cl = el("label", "lcs-custom");
        const ci = el("input"); ci.type = "color"; ci.value = cfg.accent; ci.setAttribute("aria-label", "Custom accent color");
        ci.addEventListener("input", () => change({ theme: "custom", accent: ci.value }));
        cl.append(ci, document.createTextNode(" Custom"));
        sw.appendChild(cl);
        row.append(lab, sw);
        row.sync = () => {
          const c = store.get();
          sw.querySelectorAll(".lcs-swatch").forEach((b) => b.setAttribute("aria-pressed", String(c.theme === b.dataset.k)));
          cl.classList.toggle("on", c.theme === "custom");
          ci.value = c.accent;
        };
      } else if (f.type === "coloropt") {
        const lab = el("label", "lcs-toggle");
        const chk = el("input"); chk.type = "checkbox"; chk.checked = !!cfg[f.onKey];
        const sw = el("span", "lcs-sw");
        lab.append(chk, sw, el("span", "lcs-lbl", f.label));
        const ci = el("input", "lcs-color"); ci.type = "color"; ci.value = cfg[f.key];
        ci.setAttribute("aria-label", f.label);
        chk.addEventListener("change", () => change({ [f.onKey]: chk.checked }));
        ci.addEventListener("input", () => change({ [f.key]: ci.value, [f.onKey]: true }));
        row.append(lab, ci);
        row.sync = () => { const c = store.get(); chk.checked = !!c[f.onKey]; ci.value = c[f.key]; };
      } else if (f.type === "buttons") {
        if (f.label) row.appendChild(el("span", "lcs-lbl", f.label));
        const wrap = el("div", "lcs-btns");
        f.buttons.forEach(([act, text, kind]) => {
          const b = el("button", "lcs-btn " + (kind || ""), text); b.type = "button";
          let armed = false, timer = null;
          b.addEventListener("click", () => {
            if (kind === "confirm" && !armed) {
              armed = true; b.textContent = "Click again to confirm";
              timer = setTimeout(() => { armed = false; b.textContent = text; }, 3000);
              return;
            }
            clearTimeout(timer); armed = false; b.textContent = text;
            if (act === "reset") { store.reset(); if (hooks.onChange) hooks.onChange(); rows.forEach((r) => r.sync && r.sync()); refresh(); }
            else if (hooks.action) hooks.action(act);
          });
          wrap.appendChild(b);
        });
        row.appendChild(wrap);
      } else if (f.type === "looks") {
        row.appendChild(el("p", "lcs-note", f.label));
        const grid = el("div", "lcs-looks");
        Object.keys(LC.LOOKS).forEach((k) => {
          const L = LC.LOOKS[k];
          const b = el("button", "lcs-look"); b.type = "button";
          const chip = el("span", "lcs-chip");
          chip.style.background = "linear-gradient(135deg," + L.swatch[0] + " 55%," + L.swatch[1] + " 56%)";
          b.append(chip, el("span", "lcs-looklbl", L.label));
          b.addEventListener("click", () => {
            change(LC.lookPatch(k));
            rows.forEach((r) => r.sync && r.sync());
          });
          grid.appendChild(b);
        });
        row.appendChild(grid);
      } else if (f.type === "note") {
        row.appendChild(el("p", "lcs-note", f.text));
      }
      rows.push(Object.assign(row, { when: f.when, sync: row.sync }));
      return row;
    }

    LC.SCHEMA.forEach((t, i) => {
      if (t.desktop && !opts.desktop) return;
      const tab = el("button", "lcs-tab", t.tab);
      tab.type = "button"; tab.setAttribute("role", "tab");
      const pane = el("div", "lcs-pane");
      pane.setAttribute("role", "tabpanel");
      t.groups.forEach((gr) => {
        const sec = el("section", "lcs-group");
        sec.appendChild(el("h3", "", gr.title));
        gr.fields.forEach((f) => sec.appendChild(field(f)));
        pane.appendChild(sec);
      });
      tab.addEventListener("click", () => select(panes.length ? panes.findIndex((p) => p.tab === tab) : 0));
      panes.push({ tab, pane });
      tabs.appendChild(tab);
    });

    function select(i) {
      panes.forEach((p, n) => {
        p.pane.hidden = n !== i;
        p.tab.setAttribute("aria-selected", String(n === i));
      });
    }

    function refresh() {
      const c = store.get();
      rows.forEach((r) => {
        if (r.sync) r.sync();
        r.hidden = r.when ? !r.when(c) : false;
      });
    }

    container.appendChild(tabs);
    panes.forEach((p) => container.appendChild(p.pane));
    select(0);
    refresh();
    return { refresh, select };
  };
})(window);
