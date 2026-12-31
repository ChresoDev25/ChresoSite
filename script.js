"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu");
  const nav = document.querySelector("#nav");
  const portalButton = document.querySelector(".portal-toggle");
  const portalMenu = document.querySelector("#portal-menu");
  const year = document.querySelector("#year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    });

    nav.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        menuButton.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
      }
    });
  }

  if (portalButton && portalMenu) {
    portalButton.addEventListener("click", () => {
      const open = portalButton.getAttribute("aria-expanded") !== "true";
      portalButton.setAttribute("aria-expanded", String(open));
      portalMenu.classList.toggle("open", open);
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".portal-wrap")) {
        portalButton.setAttribute("aria-expanded", "false");
        portalMenu.classList.remove("open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        portalButton.setAttribute("aria-expanded", "false");
        portalMenu.classList.remove("open");
        portalButton.focus();
      }
    });
  }
});

/* Subtle scroll reveals and pointer-responsive depth; no third-party code. */
document.addEventListener("DOMContentLoaded", () => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const reveal = [
    ...document.querySelectorAll(".page-hero, .page-section, .band, .photo-strip, footer"),
  ];

  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("motion-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -35px 0px" },
    );

    reveal.forEach((element) => {
      element.classList.add("motion-item");
      observer.observe(element);
    });
  }

  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const cards = document.querySelectorAll(
    ".page-card, .programme-groups article, .mode-grid article, .value-grid article, .contact-grid article, .campus-list article",
  );

  cards.forEach((card) => {
    card.classList.add("pointer-card");

    card.addEventListener("pointermove", (event) => {
      const box = card.getBoundingClientRect();
      const dx = (event.clientX - box.left) / box.width - 0.5;
      const dy = (event.clientY - box.top) / box.height - 0.5;
      card.style.setProperty("--tilt-x", `${dx * 3}deg`);
      card.style.setProperty("--tilt-y", `${dy * -3}deg`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
});
