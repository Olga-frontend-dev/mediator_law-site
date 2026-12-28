document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(
    ".hero, .statistics, .about, .services, .principles, .education, .footer"
  );

  if (!("IntersectionObserver" in window)) {
    sections.forEach((s) => s.classList.add("is-visible"));
    return;
  }

  sections.forEach((s) => s.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
  );

  sections.forEach((s) => observer.observe(s));
});

function toggleLanguage() {
  const currentLang = document.documentElement.lang || "ru";
  const targetLang = currentLang === "en" ? "ru" : "en";

  // Google Translate cookie
  document.cookie = `googtrans=/ru/${targetLang}; path=/`;
  document.cookie = `googtrans=/ru/${targetLang}; path=/; domain=${location.hostname}`;

  // Перезагружаем страницу
  location.reload();
}
