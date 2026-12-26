/** Runs on every frame in which the page scrolled or resized, and once at the start. */
export function onScroll(update: () => void) {
  let queued = false;
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  request();
}

/** Marks elements with data-seen the first time they enter the screen. CSS does the rest. */
export function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-seen", "");
        observer.unobserve(target);
      }
    },
    { threshold: 0.25 },
  );
  for (const element of document.querySelectorAll("[data-reveal]"))
    observer.observe(element);
}
