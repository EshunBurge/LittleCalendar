/* Little Calendar: the widget window. */
const root = document.getElementById("app");
const firstRun = !LC.store.exists();

LC.mount(root, {
  gear: true,
  onGear: () => window.api.openSettings(false),
  onTodos: (list) => LC.store.set({ todos: list })
});

function fit() {
  const r = root.getBoundingClientRect();
  window.api.resize(Math.ceil(r.width), Math.ceil(r.height));
}

function show() {
  const cfg = LC.store.get();
  LC.render(root, cfg);
  window.api.apply({ alwaysOnTop: cfg.alwaysOnTop, openAtLogin: cfg.openAtLogin, hotkey: cfg.hotkey });
  fit();
}

show();
LC.store.onChange(show);                 // settings window changed something
LC.run(root, () => LC.store.get());
new ResizeObserver(fit).observe(root);   // keep the window the same size as the widget

if (firstRun) {
  LC.store.set({});
  window.api.openSettings(true);
}
