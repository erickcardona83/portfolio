/**
 * Sequential fade-in-up animation
 * Add the class "fade-in" to each element you want to animate.
 */

document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".fade-in");

  if (!elements.length) return;

  const staggerDelay = 150; // Delay between elements
  const duration = 700; // Animation duration
  const distance = 30; // Upward movement in pixels

  // Respect reduced-motion accessibility settings
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => {
      element.style.opacity = "1";
      element.style.transform = "none";
    });

    return;
  }

  // Apply the initial hidden state
  elements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = `translateY(${distance}px)`;

    element.style.transition = [
      `opacity ${duration}ms ease`,
      `transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`,
    ].join(", ");

    element.style.willChange = "opacity, transform";
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleElements = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) =>
          a.target.compareDocumentPosition(b.target) &
          Node.DOCUMENT_POSITION_FOLLOWING
            ? -1
            : 1,
        );

      visibleElements.forEach((entry, index) => {
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";

          setTimeout(() => {
            entry.target.style.willChange = "auto";
          }, duration);
        }, index * staggerDelay);

        // Animate each element only once
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -5% 0px",
    },
  );

  elements.forEach((element) => observer.observe(element));
});
