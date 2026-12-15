/* Narai Sarso â€” nav.js
   Shared header + footer. Pages that already contain .site-header /
   .site-footer markup (the skeletons do) get it wired up; pages without
   it get it injected. Also: mobile hamburger, aria-current marking, and
   fade-in on scroll via IntersectionObserver (prefers-reduced-motion respected).
   Usage: <script src="js/nav.js" defer></script> */

(function () {
  "use strict";

  var LOGO =
    '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
    '<circle cx="24" cy="24" r="22" fill="#a87d0f"/>' +
    '<path d="M24 8c-6 6-9 12-9 18a9 9 0 0 0 18 0c0-6-3-12-9-18z" fill="#faf3e3"/>' +
    '<path d="M24 14c-3.5 4-5 8-5 11a5 5 0 0 0 10 0c0-3-1.5-7-5-11z" fill="#d4a017"/>' +
    "</svg>";

  var PAGES = [
    { href: "index.html", label: "Home" },
    { href: "story.html", label: "Our Story" },
    { href: "product.html", label: "Products" },
    { href: "team.html", label: "Team" },
    { href: "contact.html", label: "Contact" },
  ];

  var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  function navLink(p) {
    var isCurrent = current === p.href.toLowerCase();
    return (
      '<li><a href="' + p.href + '"' +
      (isCurrent ? ' aria-current="page"' : "") +
      ">" + p.label + "</a></li>"
    );
  }

  /* --- header: wire existing, or inject --- */
  var header = document.querySelector(".site-header");

  if (!header) {
    header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<div class="container nav-inner">' +
      '<a class="site-logo" href="index.html" aria-label="Narai Sarso â€” home">' +
      LOGO + "<span>Narai Sarso</span></a>" +
      '<button class="nav-toggle" type="button" aria-expanded="false" ' +
      'aria-controls="site-nav" aria-label="Toggle menu"><span></span></button>' +
      '<nav id="site-nav" class="site-nav" aria-label="Main"><ul>' +
      PAGES.map(navLink).join("") +
      "</ul></nav></div>";
    document.body.insertBefore(header, document.body.firstChild);
  } else {
    // mark the current page in a static nav
    header.querySelectorAll(".site-nav a").forEach(function (a) {
      if ((a.getAttribute("href") || "").toLowerCase() === current) {
        a.setAttribute("aria-current", "page");
      }
    });
  }

  /* --- hamburger --- */
  var toggle = header.querySelector(".nav-toggle");
  var nav = header.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* --- footer: inject only when missing --- */
  if (!document.querySelector(".site-footer")) {
    var footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container"><div class="footer-grid">' +
      "<div><h3>Narai Sarso</h3><p>Pure mustard oil,<br>honest and earthy.</p></div>" +
      "<div><h3>Explore</h3><ul>" +
      PAGES.map(function (p) {
        return "<li><a href=\"" + p.href + "\">" + p.label + "</a></li>";
      }).join("") +
      "</ul></div>" +
      "<div><h3>Contact</h3><p>Placeholder address line.<br>Placeholder phone.</p></div>" +
      "</div>" +
      '<p class="footer-bottom">&copy; ' + new Date().getFullYear() +
      " Narai Sarso. All rights reserved.</p></div>";
    document.body.appendChild(footer);
  }

  /* --- fade-in on scroll --- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach(function (el) { io.observe(el); });
  }
  /* --- why-narai-list stagger --- */
  var listItems = document.querySelectorAll(".why-narai-list li");
  if (listItems.length && "IntersectionObserver" in window && !reduce) {
    var listIO = new IntersectionObserver(function(entries) {
      entries.forEach(function(en) {
        if (en.isIntersecting) { en.target.classList.add("in"); listIO.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    listItems.forEach(function(el) { listIO.observe(el); });
  } else {
    listItems.forEach(function(el) { el.classList.add("in"); });
  }

})();

