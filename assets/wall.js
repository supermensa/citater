// Fordeler klip i to spalter: hvert klip lægges, nyeste først, i den spalte
// der er kortest lige nu. Uden JavaScript vises alt i én spalte.
(() => {
  const wide = matchMedia("(min-width: 760px)");
  const walls = [...document.querySelectorAll(".wall")].map((el) => ({ el, clips: [...el.children] }));

  function layout() {
    for (const { el, clips } of walls) {
      const count = wide.matches ? Math.min(2, clips.length) : 1;
      const cols = Array.from({ length: count }, () => {
        const col = document.createElement("div");
        col.className = "col";
        return col;
      });
      el.classList.add("measuring"); // spalterne må ikke strækkes, mens de måles
      el.replaceChildren(...cols);
      for (const clip of clips) {
        cols.reduce((a, b) => (b.offsetHeight < a.offsetHeight ? b : a)).append(clip);
      }
      el.classList.remove("measuring");
    }
  }

  layout();
  // Billedernes højde kendes først, når de er hentet.
  if (document.readyState !== "complete") addEventListener("load", layout, { once: true });
  wide.addEventListener("change", layout);
})();
