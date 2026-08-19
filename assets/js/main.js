/* =====================================================================
   HELINOX — shared site behaviour
   - mobile nav toggle
   - KO/EN language toggle (structural labels; body copy remains KO —
     see plan §7 "다국어 대응" strategy note; full translation is future work)
   - accordion (tablet spec table — plan §7)
   - filter chips (SHOP category / STORY collab archive)
   - active nav highlighting
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- Mobile nav ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- Active nav item ---------- */
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a, .mobile-nav a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === path) a.setAttribute("aria-current", "page");
  });

  /* ---------- KO / EN toggle ----------
     Applies to elements marked with data-en. Only nav / hero / CTA / section
     titles carry an English string for now (structural navigation demo);
     full body-copy translation is flagged as future work in the plan. */
  var langBtn = document.querySelector(".lang-toggle");
  var currentLang = localStorage.getItem("helinox-lang") || "ko";

  function applyLang(lang) {
    document.documentElement.lang = lang === "en" ? "en" : "ko";
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (!el.dataset.ko) el.dataset.ko = el.textContent;
      el.textContent = lang === "en" ? el.dataset.en : el.dataset.ko;
    });
    if (langBtn) langBtn.textContent = lang === "en" ? "KO" : "EN";
    localStorage.setItem("helinox-lang", lang);
  }

  if (langBtn) {
    applyLang(currentLang);
    langBtn.addEventListener("click", function () {
      currentLang = currentLang === "en" ? "ko" : "en";
      applyLang(currentLang);
    });
  }

  /* ---------- Accordion (spec table — tablet) ---------- */
  document.querySelectorAll(".accordion-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (panel) panel.classList.toggle("is-open", !expanded);
    });
  });

  /* ---------- Filter chips (generic: SHOP category / collab archive) ---------- */
  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var buttons = group.querySelectorAll("[data-filter]");
    var targetSelector = group.getAttribute("data-filter-group");
    var items = document.querySelectorAll(targetSelector + " [data-category]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        var filter = btn.getAttribute("data-filter");
        items.forEach(function (item) {
          var show = filter === "all" || item.getAttribute("data-category") === filter;
          item.style.display = show ? "" : "none";
        });
      });
    });
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
