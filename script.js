// Бородашвили — интерактивность сайта

document.addEventListener("DOMContentLoaded", () => {
  // Текущий год в подвале
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Мобильное меню
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  if (toggle && header) {
    toggle.addEventListener("click", () => {
      const open = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    // Закрываем меню после клика по ссылке
    header.querySelectorAll(".nav a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Плавное появление секций при прокрутке
  const revealEls = document.querySelectorAll(
    ".section-head, .about__text, .about__features li, .menu-card, " +
      ".atmosphere__text, .atmo-card, .location-card, .delivery__text, .delivery__highlight"
  );
  revealEls.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // Лёгкая каскадная задержка для соседних элементов
            entry.target.style.transitionDelay = `${(i % 4) * 80}ms`;
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
});
