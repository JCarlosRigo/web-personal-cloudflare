const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelectorAll(".site-nav a");
const year = document.querySelector("[data-year]");
const revealItems = document.querySelectorAll(".reveal");

if (year) {
  year.textContent = new Date().getFullYear();
}

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

if (navToggle && nav && header) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    header.classList.toggle("menu-active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);

    if (window.lucide) {
      navToggle.innerHTML = `<i data-lucide="${isOpen ? "x" : "menu"}"></i>`;
      window.lucide.createIcons();
    }
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (!nav || !navToggle || !header) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
    header.classList.remove("menu-active");
    document.body.classList.remove("menu-open");

    if (window.lucide) {
      navToggle.innerHTML = '<i data-lucide="menu"></i>';
      window.lucide.createIcons();
    }
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      sectionObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => sectionObserver.observe(item));

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

document.querySelectorAll("main section[id]").forEach((section) => {
  activeObserver.observe(section);
});

if (window.lucide) {
  window.lucide.createIcons();
}
