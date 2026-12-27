(() => {
  const root = document.documentElement;
  const cards = [...document.querySelectorAll(".projects-list > .case-card")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!cards.length || reducedMotion.matches || !("IntersectionObserver" in window)) return;

  root.classList.add("case-card-reveal-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries
        .filter(
          (entry) =>
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.2 &&
            !entry.target.classList.contains("is-revealed")
        )
        .sort((a, b) => cards.indexOf(a.target) - cards.indexOf(b.target));

      entering.forEach((entry, index) => {
        const card = entry.target;
        card.style.setProperty("--case-card-reveal-delay", `${index * 65}ms`);
        card.classList.add("is-revealed");
        observer.unobserve(card);
      });
    },
    { threshold: 0.2 }
  );

  cards.forEach((card) => observer.observe(card));

  reducedMotion.addEventListener?.("change", (event) => {
    if (!event.matches) return;
    observer.disconnect();
    root.classList.remove("case-card-reveal-ready");
    cards.forEach((card) => {
      card.style.removeProperty("--case-card-reveal-delay");
      card.classList.add("is-revealed");
    });
  });
})();
