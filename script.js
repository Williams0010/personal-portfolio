(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  var navLinks = siteNav ? siteNav.querySelectorAll("a[href^=\"#\"]") : [];

  function setNavOpen(open) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    siteNav.classList.toggle("is-open", open);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!open);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) {
          setNavOpen(false);
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNavOpen(false);
    });
  }

  // Optional: highlight nav link for current section (simple scroll spy)
  var sections = document.querySelectorAll("main section[id]");
  var navAnchors = document.querySelectorAll(".site-nav a[href^=\"#\"]");

  function updateActiveNav() {
    if (!sections.length || !navAnchors.length) return;
    var scrollY = window.scrollY;
    var current = "";
    sections.forEach(function (sec) {
      var top = sec.offsetTop - 100;
      if (scrollY >= top) {
        current = sec.getAttribute("id") || "";
      }
    });
    navAnchors.forEach(function (a) {
      var href = a.getAttribute("href") || "";
      var id = href.replace("#", "");
      var active = id === current;
      if (active) {
        a.setAttribute("aria-current", "page");
        a.classList.add("is-active");
      } else {
        a.removeAttribute("aria-current");
        a.classList.remove("is-active");
      }
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  });
  updateActiveNav();
})();
