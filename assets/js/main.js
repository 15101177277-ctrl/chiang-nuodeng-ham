/* ==========================================================================
   CHI ANG · 赤昂诺邓火腿 — 交互与滚动动效脚本
   零外部依赖 · 纯原生 JavaScript
   ========================================================================== */

(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var menuBtn = document.getElementById("mobile-menu-btn");
  var drawer = document.getElementById("mobile-drawer");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var drawerLinks = Array.prototype.slice.call(document.querySelectorAll(".mobile-drawer a"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  function updateHeaderState() {
    if (!header) return;
    if (window.scrollY > 36) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  function setDrawerOpen(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    menuBtn.textContent = open ? "✕" : "☰";
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      var isOpen = drawer.classList.contains("open");
      setDrawerOpen(!isOpen);
    });

    drawerLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("open")) {
        setDrawerOpen(false);
      }
    });
  }

  function setActiveNav(sectionId) {
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === "#" + sectionId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });

    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0
      }
    );

    sections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();
})();
