(() => {
  const slides = [...document.querySelectorAll(".slide")];
  const counter = document.getElementById("slide-counter");
  let idx = 0;

  function show(n) {
    idx = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, i) => s.classList.toggle("active", i === idx));
    counter.textContent = `${idx + 1} / ${slides.length}`;
  }

  document.getElementById("btn-prev").addEventListener("click", () => show(idx - 1));
  document.getElementById("btn-next").addEventListener("click", () => show(idx + 1));
  document.getElementById("btn-print").addEventListener("click", () => window.print());
  document.addEventListener("keydown", (e) => {
    const tag = e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "ArrowRight" || e.key === " ") {
      if (e.key === " ") e.preventDefault();
      show(idx + 1);
    }
    if (e.key === "ArrowLeft") show(idx - 1);
  });

  show(0);
})();
