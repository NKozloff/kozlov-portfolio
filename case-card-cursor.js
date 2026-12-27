(() => {
  const root = document.documentElement;
  const cursor = document.querySelector(".case-card-cursor");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!cursor) return;

  const CARD_SELECTOR = ".projects-list > .case-card";
  const ACTIVE_ROOT_CLASS = "is-card-cursor-active";
  const VISIBLE_CLASS = "is-visible";

  let isActive = false;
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

  const setActive = (active) => {
    if (active === isActive) return;
    isActive = active;
    root.classList.toggle(ACTIVE_ROOT_CLASS, active);
    cursor.classList.toggle(VISIBLE_CLASS, active);
  };

  const cardAt = (target) =>
    target instanceof Element ? target.closest(CARD_SELECTOR) : null;

  const refreshAtPoint = () => {
    if (!finePointer.matches || !hasPosition) {
      setActive(false);
      return;
    }

    const target = document.elementFromPoint(lastX, lastY);
    if (!cardAt(target)) {
      setActive(false);
      return;
    }

    placeCursor(lastX, lastY);
    setActive(true);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch" || !finePointer.matches) {
        setActive(false);
        return;
      }

      lastX = event.clientX;
      lastY = event.clientY;
      hasPosition = true;

      if (!cardAt(event.target)) {
        setActive(false);
        return;
      }

      placeCursor(lastX, lastY);
      setActive(true);
    },
    { passive: true }
  );

  window.addEventListener("scroll", refreshAtPoint, { passive: true });
  window.addEventListener("resize", refreshAtPoint, { passive: true });

  const deactivate = () => setActive(false);
  const handlePointerLeave = () => {
    hasPosition = false;
    setActive(false);
  };

  document.documentElement.addEventListener("pointerleave", handlePointerLeave);
  window.addEventListener("blur", handlePointerLeave);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) handlePointerLeave();
  });

  finePointer.addEventListener?.("change", (event) => {
    if (!event.matches) deactivate();
  });
})();
