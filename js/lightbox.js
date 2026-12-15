/* lightbox.js — click to expand images and videos, click again to close */
(function () {
  "use strict";

  var overlay = document.createElement("div");
  overlay.className = "lb-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Expanded media");

  var inner = document.createElement("div");
  inner.className = "lb-inner";

  var closeBtn = document.createElement("button");
  closeBtn.className = "lb-close";
  closeBtn.setAttribute("aria-label", "Close");
  closeBtn.textContent = "×";

  inner.appendChild(closeBtn);
  overlay.appendChild(inner);
  document.body.appendChild(overlay);

  var currentMedia = null;

  function openLightbox(el) {
    var clone;
    if (el.tagName === "VIDEO") {
      clone = document.createElement("video");
      clone.src = el.src || el.querySelector("source") && el.querySelector("source").src;
      clone.controls = true;
      clone.autoplay = true;
      clone.playsInline = true;
      clone.loop = el.loop;
    } else {
      clone = document.createElement("img");
      clone.src = el.src;
      clone.alt = el.alt || "";
    }
    // remove old clone
    var old = inner.querySelector("img, video");
    if (old) inner.removeChild(old);
    inner.insertBefore(clone, closeBtn);
    overlay.classList.add("open");
    currentMedia = el;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    overlay.classList.remove("open");
    var v = inner.querySelector("video");
    if (v) { v.pause(); inner.removeChild(v); }
    var i = inner.querySelector("img");
    if (i) inner.removeChild(i);
    currentMedia = null;
    document.body.style.overflow = "";
  }

  // Wire up all .expandable elements now and on future mutations
  function wireAll() {
    document.querySelectorAll(".expandable:not([data-lb-wired])").forEach(function (el) {
      el.setAttribute("data-lb-wired", "1");
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        openLightbox(el);
      });
    });
  }

  // Close on overlay click or close button
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay || e.target === closeBtn) closeLightbox();
  });

  // Close on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeLightbox();
  });

  // Run after DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireAll);
  } else {
    wireAll();
  }
})();
