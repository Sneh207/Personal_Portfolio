import { useEffect } from "react";

export function useScrollReveal(selector = "[data-reveal]") {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(selector)
    );

    if (!("IntersectionObserver" in window) || elements.length === 0) {
      elements.forEach((el) => {
        el.classList.add("reveal-item", "reveal-visible");
        el.setAttribute("data-reveal-ready", "true");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            target.classList.add("reveal-visible");
          } else {
            target.classList.remove("reveal-visible");
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -5% 0px",
      }
    );

    elements.forEach((el) => {
      el.classList.add("reveal-item");
      el.setAttribute("data-reveal-ready", "true");
      const delay = el.getAttribute("data-reveal-delay");
      if (delay) {
        el.style.setProperty("--reveal-delay", `${delay}ms`);
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [selector]);
}
