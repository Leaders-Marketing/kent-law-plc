(function () {
  "use strict";

  var NAV_BREAKPOINT = 1200;

  var header = document.getElementById("site-header");
  var topBar = document.getElementById("site-top-bar");
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("menu-toggle");
  var overlay = document.getElementById("nav-overlay");
  var contactForm = document.getElementById("contact-form");

  function isMobileNav() {
    return window.matchMedia("(max-width: " + NAV_BREAKPOINT + "px)").matches;
  }

  function setNavOpen(open) {
    if (!nav || !toggle || !overlay) return;

    nav.classList.toggle("is-open", open);
    toggle.classList.toggle("is-active", open);
    overlay.classList.toggle("is-visible", open);
    document.body.classList.toggle("is-nav-open", open);

    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.setAttribute("aria-hidden", open || !isMobileNav() ? "false" : "true");
    overlay.setAttribute("aria-hidden", open ? "false" : "true");
  }

  function closeNav() {
    setNavOpen(false);
  }

  function toggleNav() {
    setNavOpen(!nav.classList.contains("is-open"));
  }

  function updateChromeHeight() {
    var height = 0;
    if (topBar) height += topBar.offsetHeight;
    if (header) {
      // Measure full sticky header (includes top bar)
      height = header.offsetHeight;
    }
    document.documentElement.style.setProperty(
      "--site-chrome-height",
      height + "px"
    );
  }

  function initChromeObserver() {
    if (!header || typeof ResizeObserver === "undefined") {
      updateChromeHeight();
      return;
    }

    var observer = new ResizeObserver(function () {
      updateChromeHeight();
    });

    observer.observe(header);
    if (topBar) observer.observe(topBar);
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      toggleNav();
    });
  }

  if (overlay) {
    overlay.addEventListener("click", closeNav);
  }

  if (nav) {
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (isMobileNav()) closeNav();
      });
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeNav();
  });

  window.addEventListener("resize", function () {
    updateChromeHeight();
    if (!isMobileNav()) closeNav();
  });

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("This is a design concept. Form submission is not connected.");
    });
  }

  // Initial aria state for desktop vs mobile
  if (nav) {
    nav.setAttribute("aria-hidden", isMobileNav() ? "true" : "false");
  }

  initChromeObserver();
  updateChromeHeight();
  window.addEventListener("load", updateChromeHeight);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateChromeHeight);
  }
})();
