/* ==================== MON DEF v49 : défilement moderne ====================
   Apparition des blocs au défilement, barre de progression, barre du haut en verre,
   bouton « Revenir en haut » et bouton « Créer mon compte » de la page d'accueil.
   Tout reste lisible si ce script ne tourne pas. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  // ---- Apparition au défilement ----
  var io = null;
  if ("IntersectionObserver" in window && !reduce) {
    root.classList.add("js-reveal");
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  }
  function watch(el, cls) {
    if (!io || el.dataset.revealDone) return;
    el.dataset.revealDone = "1";
    if (cls) el.classList.add(cls);
    io.observe(el);
  }
  document.querySelectorAll(".reveal").forEach(function (el) { watch(el); });

  // Les cartes ajoutées par l'application (sujets, matières) apparaissent aussi en douceur.
  var APP_CARDS = ".exam-card, .home-subj, .home-sec, .hero-banner, .work-intro";
  function scanApp(node) {
    if (!io || !node || node.nodeType !== 1) return;
    if (node.matches && node.matches(APP_CARDS)) watch(node, "reveal-soft");
    if (node.querySelectorAll) node.querySelectorAll(APP_CARDS).forEach(function (el) { watch(el, "reveal-soft"); });
  }
  var shell = document.getElementById("app-shell");
  if (io && shell && "MutationObserver" in window) {
    scanApp(shell);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) { m.addedNodes.forEach(scanApp); });
    }).observe(shell, { childList: true, subtree: true });
  }

  // ---- Barre de progression, barre du haut, bouton « Revenir en haut » ----
  var bar = document.createElement("div");
  bar.id = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  var top = document.createElement("button");
  top.id = "back-to-top";
  top.type = "button";
  top.setAttribute("aria-label", "Revenir en haut de la page");
  top.textContent = "↑";
  top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  document.body.appendChild(top);

  var topbar = document.querySelector(".topbar");
  var ticking = false;
  var lastY = window.scrollY || 0;
  function onScroll() {
    ticking = false;
    var y = window.scrollY || root.scrollTop || 0;
    var max = (root.scrollHeight - window.innerHeight) || 1;
    bar.style.transform = "scaleX(" + Math.min(1, Math.max(0, y / max)) + ")";
    if (topbar) {
      topbar.classList.toggle("is-scrolled", y > 12);
      // En-tête : caché en descendant, visible dès qu'on remonte, toujours visible en haut de page ou menu ouvert.
      var dy = y - lastY;
      var keep = y < 80 || document.body.classList.contains("drawer-open") || topbar.contains(document.activeElement);
      if (keep || dy < -6) topbar.classList.remove("is-hidden");
      else if (dy > 6 && y > 140) topbar.classList.add("is-hidden");
      if (Math.abs(dy) > 6 || keep) lastY = y;
    }
    top.classList.toggle("is-shown", y > window.innerHeight * 0.9);
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  if (topbar) topbar.addEventListener("focusin", function () { topbar.classList.remove("is-hidden"); });
  onScroll();

  // ---- « Créer mon compte » : remonte au formulaire d'inscription ----
  document.querySelectorAll("[data-scroll-signup]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (typeof window.showAuthForm === "function") window.showAuthForm("register");
      var card = document.querySelector(".auth-card");
      if (card) card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      var first = document.querySelector("#form-register input");
      if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); } }, reduce ? 0 : 600);
    });
  });
})();
