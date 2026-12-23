// "Kopiér link" på et klips egen side. Knappen er skjult uden JavaScript.
(() => {
  const button = document.getElementById("copy-link");
  const label = button.textContent;
  let timer;
  button.hidden = false;
  button.addEventListener("click", async () => {
    const url = location.origin + location.pathname;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      prompt("Kopiér linket her:", url);
      return;
    }
    button.textContent = "Kopieret!";
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = label; }, 2000);
  });
})();
