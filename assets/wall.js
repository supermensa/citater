// Fordeler klip i spalter: hvert klip lægges, nyeste først, i den spalte der
// er kortest lige nu. Uden JavaScript vises alt i én spalte.
(() => {
  const walls = [...document.querySelectorAll(".wall")].map((el) => ({ el, clips: [...el.children] }));
  // 1 spalte på mobil, ellers mindst 2 og én mere for hver 700 px.
  const columns = () => (innerWidth < 760 ? 1 : Math.max(2, Math.ceil(innerWidth / 700)));
  let count;

  function layout() {
    count = columns();
    for (const { el, clips } of walls) {
      const cols = Array.from({ length: count }, () => {
        const col = document.createElement("div");
        col.className = "col";
        return col;
      });
      el.replaceChildren(...cols);
      for (const clip of clips) {
        cols.reduce((a, b) => (b.offsetHeight < a.offsetHeight ? b : a)).append(clip);
      }
    }
  }

  layout();
  // Billedernes højde kendes først, når de er hentet.
  if (document.readyState !== "complete") addEventListener("load", layout, { once: true });
  addEventListener("resize", () => { if (columns() !== count) layout(); });
})();
