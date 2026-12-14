/* Little Calendar: the settings window. */
const pv = document.getElementById("pv");
LC.mount(pv, { gear: false, onTodos: (list) => LC.store.set({ todos: list }) });

function redraw() { LC.render(pv, LC.store.get()); }
redraw();
LC.run(pv, () => LC.store.get());
LC.store.onChange(() => { redraw(); form.refresh(); });   // the widget changed (for example a to-do)

const form = LC.buildSettings(document.getElementById("form"), LC.store, {
  onChange: redraw,
  action: (name) => {
    if (name === "quit") window.api.quit();
    else window.api.corner(name);
  }
}, { desktop: true });

if (location.search.indexOf("welcome=1") !== -1) {
  document.getElementById("welcome").hidden = false;
  document.getElementById("heading").textContent = "Welcome to Little Calendar";
}
document.getElementById("done").addEventListener("click", () => window.close());
