/* KlinicMax — interactions */
(function () {
  "use strict";

  /* ---------- sticky header ---------- */
  var header = document.getElementById("header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = (Array.prototype.indexOf.call(el.parentNode.children, el) % 4) * 70;
            setTimeout(function () {
              el.classList.add("is-in");
            }, delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- accordion ---------- */
  var accordion = document.getElementById("accordion");
  if (accordion) {
    var triggers = accordion.querySelectorAll(".acc-trigger");
    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var item = trigger.parentNode;
        var panel = item.querySelector(".acc-panel");
        var isOpen = item.classList.contains("is-open");

        triggers.forEach(function (other) {
          var otherItem = other.parentNode;
          var otherPanel = otherItem.querySelector(".acc-panel");
          otherItem.classList.remove("is-open");
          other.setAttribute("aria-expanded", "false");
          otherPanel.style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  }

  /* ---------- booking form ---------- */
  var form = document.getElementById("bookingForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var clinic = (data.get("clinic") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var phone = (data.get("phone") || "").toString().trim();
      var specialty = (data.get("specialty") || "").toString().trim();
      var message = (data.get("message") || "").toString().trim();

      if (!name || !clinic || !email || !message) {
        if (note) {
          note.textContent = "Please fill in your name, clinic, email and the growth blocker.";
          note.style.color = "#C4553F";
        }
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (note) {
          note.textContent = "That email address doesn't look right.";
          note.style.color = "#C4553F";
        }
        return;
      }

      var body = [
        "Name: " + name,
        "Clinic: " + clinic,
        "Email: " + email,
        "WhatsApp: " + (phone || "—"),
        "Specialty & emirate: " + (specialty || "—"),
        "",
        "Biggest growth blocker:",
        message
      ].join("\n");

      var href =
        "mailto:hello@klinicmax.com" +
        "?subject=" + encodeURIComponent("Strategy call request — " + clinic) +
        "&body=" + encodeURIComponent(body);

      if (note) {
        note.style.color = "";
        note.textContent = "Opening your email app — send it and we'll reply within one business day.";
      }
      window.location.href = href;
    });
  }

  /* ---------- year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
