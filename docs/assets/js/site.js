// ORLITHEN website behaviour. Plain JavaScript, no dependencies, no tracking.
(function () {
  "use strict";
  var C = window.ORLITHEN_CONFIG || {};
  var has = function (v) { return typeof v === "string" && v.trim() !== ""; };

  // Links from the config: a filled value replaces the link; an empty one
  // hides it, so the page never shows a link that goes nowhere.
  document.querySelectorAll("[data-href]").forEach(function (a) {
    var v = C[a.getAttribute("data-href")];
    if (has(v)) { a.href = v; a.hidden = false; }
    else { a.hidden = true; }
  });

  // Version labels on the download cards.
  document.querySelectorAll("[data-version]").forEach(function (el) {
    var v = C[el.getAttribute("data-version")];
    if (has(v)) { el.textContent = "· version " + v; } else { el.remove(); }
  });

  // Contact: email when configured, otherwise a GitHub issue (public).
  var issues = has(C.githubIssuesUrl) ? C.githubIssuesUrl.replace(/\/$/, "") + "/new" : "";
  var usesGitHub = false;
  document.querySelectorAll("[data-contact]").forEach(function (a) {
    var kind = a.getAttribute("data-contact");
    var title = a.getAttribute("data-title") || "";
    var email = kind === "partner" ? (C.partnershipEmail || C.contactEmail) : kind === "general" ? C.contactEmail : "";
    var p = a.querySelector("[data-text-email]");
    if (has(email)) {
      a.href = "mailto:" + email.trim() + "?subject=" + encodeURIComponent(title);
      a.removeAttribute("target"); a.removeAttribute("rel");
      if (p) p.textContent = p.getAttribute("data-text-email");
    } else if (issues) {
      a.href = issues + "?title=" + encodeURIComponent(title);
      usesGitHub = true;
      if (p) p.textContent = p.getAttribute("data-text-issue");
    } else {
      a.hidden = true;
    }
  });
  var note = document.getElementById("contact-note");
  if (note && !usesGitHub) note.hidden = true;

  // "Become a partner": straight to email when there is one.
  var partnerMail = has(C.partnershipEmail) ? C.partnershipEmail : C.contactEmail;
  document.querySelectorAll("[data-partner-cta]").forEach(function (a) {
    if (has(partnerMail)) a.href = "mailto:" + partnerMail.trim() + "?subject=" + encodeURIComponent("Partnership inquiry");
  });

  // Partners from the config (none yet: the empty state stays).
  var partners = Array.isArray(C.partners) ? C.partners.filter(function (p) { return p && has(p.name); }) : [];
  if (partners.length) {
    var list = document.getElementById("partner-list");
    partners.forEach(function (p) {
      var el = document.createElement(has(p.url) ? "a" : "div");
      el.className = "partner";
      if (has(p.url)) { el.href = p.url; el.target = "_blank"; el.rel = "noopener"; }
      if (has(p.logo)) { var img = document.createElement("img"); img.src = p.logo; img.alt = p.name; img.loading = "lazy"; el.appendChild(img); }
      var h = document.createElement("h3"); h.textContent = p.name; el.appendChild(h);
      if (has(p.description)) { var d = document.createElement("p"); d.textContent = p.description; el.appendChild(d); }
      list.appendChild(el);
    });
    list.hidden = false;
    var empty = document.getElementById("partner-empty");
    var title = empty.querySelector("h3"), text = empty.querySelector("p");
    title.textContent = "Want to work with Orlithen?"; text.textContent = "We're always open to new collaborations.";
  }

  // Official social accounts, if any.
  var social = document.getElementById("social");
  (Array.isArray(C.social) ? C.social : []).forEach(function (s) {
    if (!s || !has(s.url) || !has(s.label)) return;
    var a = document.createElement("a"); a.href = s.url; a.textContent = s.label; a.target = "_blank"; a.rel = "noopener me";
    social.appendChild(a);
  });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Navigation: sticky border, mobile menu.
  var nav = document.querySelector(".nav");
  var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var toggle = document.querySelector(".nav-toggle"), links = document.getElementById("nav-links");
  var setOpen = function (open) { toggle.setAttribute("aria-expanded", String(open)); links.classList.toggle("open", open); };
  toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
  links.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && links.classList.contains("open")) { setOpen(false); toggle.focus(); } });

  // Gentle reveal on scroll; off for reduced motion.
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".group, .mode, .card, .dl, .contact, .split .shot, .panel, .partner-empty").forEach(function (el) {
      el.classList.add("reveal"); io.observe(el);
    });
  }
})();
