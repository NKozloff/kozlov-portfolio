(() => {
  const root = document.documentElement;
  const cursor = document.querySelector(".case-card-cursor");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!cursor) return;

  const CARD_SELECTOR = ".projects-list > .case-card";
  const ACTIVE_ROOT_CLASS = "is-card-cursor-active";
  const VISIBLE_CLASS = "is-visible";
  const ARROW_RUNNING_CLASS = "is-arrow-running";

  let activeCard = null;
  let hasPosition = false;
  let lastX = 0;
  let lastY = 0;

  const placeCursor = (x, y) => {
    lastX = x;
    lastY = y;
    hasPosition = true;
    cursor.style.setProperty("--case-card-cursor-x", `${x}px`);
    cursor.style.setProperty("--case-card-cursor-y", `${y}px`);
  };

  const setActiveCard = (card) => {
    if (card === activeCard) return;

    activeCard = card;
    const active = Boolean(card);

    root.classList.toggle(ACTIVE_ROOT_CLASS, active);
    cursor.classList.toggle(VISIBLE_CLASS, active);
    cursor.classList.remove(ARROW_RUNNING_CLASS);

    if (!active) return;

    // Restart the one-shot arrow slide on every new card entry.
    void cursor.offsetWidth;
    cursor.classList.add(ARROW_RUNNING_CLASS);
  };

  const cardAt = (target) =>
    target instanceof Element ? target.closest(CARD_SELECTOR) : null;

  const refreshAtPoint = () => {
    if (!finePointer.matches || !hasPosition) {
      setActiveCard(null);
      return;
    }

    const target = document.elementFromPoint(lastX, lastY);
    const card = cardAt(target);
    if (!card) {
      setActiveCard(null);
      return;
    }

    placeCursor(lastX, lastY);
    setActiveCard(card);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch" || !finePointer.matches) {
        setActiveCard(null);
        return;
      }

      lastX = event.clientX;
      lastY = event.clientY;
      hasPosition = true;

      const card = cardAt(event.target);
      if (!card) {
        setActiveCard(null);
        return;
      }

      placeCursor(lastX, lastY);
      setActiveCard(card);
    },
    { passive: true }
  );

  window.addEventListener("scroll", refreshAtPoint, { passive: true });
  window.addEventListener("resize", refreshAtPoint, { passive: true });

  const handlePointerLeave = () => {
    hasPosition = false;
    setActiveCard(null);
  };

  document.documentElement.addEventListener("pointerleave", handlePointerLeave);
  window.addEventListener("blur", handlePointerLeave);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) handlePointerLeave();
  });

  finePointer.addEventListener?.("change", (event) => {
    if (!event.matches) setActiveCard(null);
  });
})();
