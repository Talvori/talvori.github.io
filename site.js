const fa = document.documentElement.lang === "fa";
const requested = new URLSearchParams(location.search).get("lang");
if (requested === (fa ? "en" : "fa")) location.replace((fa ? "../" : "./fa/") + location.hash);

const scenes = [...document.querySelectorAll(".scene")];
const choices = document.querySelector(".choices");
function show(scene) {
  scenes.forEach((item, index) => {
    item.hidden = item !== scene;
    choices.children[index].setAttribute("aria-pressed", String(item === scene));
  });
}
scenes.forEach(scene => {
  const button = document.createElement("button");
  button.textContent = scene.dataset.label;
  button.setAttribute("aria-controls", scene.id);
  button.onclick = () => {
    show(scene);
    history.replaceState(null, "", "#" + scene.id);
  };
  choices.append(button);
});
choices.hidden = false;
function route() {
  const item = scenes.find(scene => "#" + scene.id === location.hash);
  show(item || scenes[0]);
  if (item || location.hash === "#views") document.querySelector("#features").scrollIntoView();
}
route();
window.addEventListener("hashchange", route);
document.querySelectorAll(".lang").forEach(link => {
  link.addEventListener("click", () => { link.hash = location.hash; });
});
const dialog = document.querySelector("dialog");
if (dialog.showModal) {
  const preview = dialog.querySelector("img");
  document.querySelectorAll(".zoom").forEach(link => {
    link.onclick = e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      preview.src = link.href;
      preview.alt = link.querySelector("img").alt;
      dialog.showModal();
    };
  });
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
}
