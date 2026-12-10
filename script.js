/**
 * Personal Resume & Bio-Data Website — Shreya Shetty
 * Interactive functionality built with jQuery and modern Web APIs
 */

(function () {
  "use strict";

  function setCurrentYear() {
    var year = String(new Date().getFullYear());
    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = year;
    }
  }

  function highlightActiveNav() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".nav-link");
    links.forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === path) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initWithJQuery($) {
    // 1. Dynamic footer year via jQuery
    $("#current-year").text(new Date().getFullYear());

    // 2. Responsive Mobile Navigation Toggle
    var $navToggle = $("#nav-toggle");
    var $navMenu = $("#primary-menu");

    function closeMobileNav() {
      $navMenu.removeClass("is-open").stop(true, true).slideUp(160, function () {
        $(this).css("display", "");
      });
      $navToggle.attr("aria-expanded", "false");
    }

    function openMobileNav() {
      $navMenu.addClass("is-open").hide().slideDown(180);
      $navToggle.attr("aria-expanded", "true");
    }

    $navToggle.on("click", function () {
      var isExpanded = $(this).attr("aria-expanded") === "true";
      if (isExpanded) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close mobile menu when clicking a link, pressing Escape, or clicking outside
    $navMenu.on("click", "a", function () {
      if (window.innerWidth < 820) {
        closeMobileNav();
      }
    });

    $(document).on("keydown", function (event) {
      if (event.key === "Escape" && $navToggle.attr("aria-expanded") === "true") {
        closeMobileNav();
        $navToggle.trigger("focus");
      }
    });

    $(document).on("click", function (event) {
      if (
        window.innerWidth < 820 &&
        $navToggle.attr("aria-expanded") === "true" &&
        !$(event.target).closest(".site-header").length
      ) {
        closeMobileNav();
      }
    });

    $(window).on("resize", function () {
      if (window.innerWidth >= 820) {
        $navMenu.removeClass("is-open").css("display", "");
        $navToggle.attr("aria-expanded", "false");
      }
    });

    // 3. Smooth Scrolling for same-page hash links
    $('a[href^="#"]').on("click", function (event) {
      var targetId = $(this).attr("href");
      if (!targetId || targetId === "#") {
        return;
      }
      var $target = $(targetId);
      if ($target.length) {
        event.preventDefault();
        var headerOffset = $(".site-header").outerHeight() || 72;
        var targetTop = $target.offset().top - headerOffset - 16;
        $("html, body").animate({ scrollTop: Math.max(0, targetTop) }, 320, function () {
          if (!$target.is("[tabindex]")) {
            $target.attr("tabindex", "-1");
          }
          $target.trigger("focus");
        });
      }
    });

    // 4. Back-to-top button visibility and action
    var $backToTop = $("#back-to-top");
    if ($backToTop.length) {
      $(window).on("scroll", function () {
        if ($(this).scrollTop() > 320) {
          $backToTop.addClass("is-visible");
        } else {
          $backToTop.removeClass("is-visible");
        }
      });

      $backToTop.on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 320);
      });
    }

    // 5. Interactive Skill Category Filter (index.html)
    var $skillButtons = $("[data-skill-filter]");
    if ($skillButtons.length) {
      $skillButtons.on("click", function () {
        var filter = $(this).data("skill-filter");
        $skillButtons.attr("aria-pressed", "false");
        $(this).attr("aria-pressed", "true");

        var $cards = $("[data-skill-category]");
        var visibleCount = 0;

        $cards.each(function () {
          var category = $(this).data("skill-category");
          var match = filter === "all" || category === filter;
          if (match) {
            $(this).stop(true, true).fadeIn(180);
            visibleCount += 1;
          } else {
            $(this).hide();
          }
        });

        $("#skill-filter-status").text(
          "Showing " + visibleCount + " skill " + (visibleCount === 1 ? "category" : "categories") + "."
        );
      });
    }

    // 6. Interactive Project Category Filter (projects.html)
    var $projectButtons = $("[data-project-filter]");
    if ($projectButtons.length) {
      $projectButtons.on("click", function () {
        var filter = $(this).data("project-filter");
        $projectButtons.attr("aria-pressed", "false");
        $(this).attr("aria-pressed", "true");

        var $projects = $("[data-project-tags]");
        var visibleCount = 0;

        $projects.each(function () {
          var tags = String($(this).data("project-tags")).split(",");
          var match = filter === "all" || tags.indexOf(filter) !== -1;
          if (match) {
            $(this).removeClass("is-hidden").hide().fadeIn(200);
            visibleCount += 1;
          } else {
            $(this).addClass("is-hidden").hide();
          }
        });

        $("#project-filter-status").text(
          "Showing " + visibleCount + " of " + $projects.length + " projects."
        );
      });
    }

    // 7. Print / Download as PDF (resume.html & biodata.html)
    $("[data-print-btn]").on("click", function () {
      window.print();
    });

    // 8. Accessible Contact Form Validation (contact.html)
    initContactForm($);
  }

  function initContactForm($) {
    var form = document.getElementById("contact-form");
    if (!form) {
      return;
    }

    var statusBox = document.getElementById("form-status");
    var supportsUserInvalid = typeof CSS !== "undefined" && CSS.supports && CSS.supports("selector(:user-invalid)");
    var touched = new WeakSet();

    // Polite live region for screen reader error announcements
    var announcer = document.createElement("div");
    announcer.setAttribute("aria-live", "polite");
    announcer.className = "visually-hidden";
    document.body.appendChild(announcer);
    var announceTimer = null;

    function linkError(el, showError) {
      var errorId = el.dataset.error;
      if (!errorId) {
        return;
      }
      var currentIds = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter(function (id) {
          return id && id !== errorId;
        });
      if (showError) {
        currentIds.push(errorId);
      }
      if (currentIds.length) {
        el.setAttribute("aria-describedby", currentIds.join(" "));
      } else {
        el.removeAttribute("aria-describedby");
      }
    }

    function validateFieldValue(el) {
      var value = el.value.trim();
      var id = el.id;

      el.setCustomValidity("");

      if (el.hasAttribute("required") && value.length === 0) {
        el.setCustomValidity("This field is required.");
        return false;
      }

      if (id === "contact-name" && value.length < 2) {
        el.setCustomValidity("Please enter at least 2 characters for your name.");
        return false;
      }

      if (id === "contact-email") {
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(value)) {
          el.setCustomValidity("Please enter a valid email address (for example, name@example.com).");
          return false;
        }
      }

      if (id === "contact-subject" && value.length < 3) {
        el.setCustomValidity("Please enter a subject of at least 3 characters.");
        return false;
      }

      if (id === "contact-message" && value.length < 10) {
        el.setCustomValidity("Please enter a message of at least 10 characters.");
        return false;
      }

      return el.validity.valid;
    }

    function updateFieldVisualAndAria(el, announce) {
      var isValid = validateFieldValue(el);
      var errorEl = el.dataset.error ? document.getElementById(el.dataset.error) : null;

      if (errorEl && !isValid) {
        errorEl.textContent = el.validationMessage;
      }

      var shouldFlag = supportsUserInvalid ? el.matches(":user-invalid") : touched.has(el) && !isValid;

      if (!supportsUserInvalid && touched.has(el)) {
        el.classList.toggle("user-invalid-fallback", !isValid);
        el.classList.toggle("user-valid-fallback", isValid);
      }

      if (shouldFlag || (!isValid && touched.has(el))) {
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        if (announce && errorEl) {
          clearTimeout(announceTimer);
          announcer.textContent = "";
          announceTimer = setTimeout(function () {
            announcer.textContent = errorEl.textContent;
          }, 350);
        }
      } else {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
      }

      return isValid;
    }

    var fields = form.querySelectorAll("input, textarea");
    fields.forEach(function (field) {
      field.setAttribute("aria-invalid", "false");

      field.addEventListener("blur", function () {
        if (field.value.trim().length > 0 || touched.has(field)) {
          touched.add(field);
          updateFieldVisualAndAria(field, true);
        }
      });

      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true" || touched.has(field)) {
          updateFieldVisualAndAria(field, false);
        }
      });
    });

    $(form).on("submit", function (event) {
      event.preventDefault();

      var firstInvalid = null;
      var invalidCount = 0;

      fields.forEach(function (field) {
        touched.add(field);
        var valid = validateFieldValue(field);
        var errorEl = field.dataset.error ? document.getElementById(field.dataset.error) : null;
        if (!valid) {
          invalidCount += 1;
          if (!firstInvalid) {
            firstInvalid = field;
          }
          if (errorEl) {
            errorEl.textContent = field.validationMessage;
          }
          field.setAttribute("aria-invalid", "true");
          field.classList.add("user-invalid-fallback");
          field.classList.remove("user-valid-fallback");
          linkError(field, true);
        } else {
          field.setAttribute("aria-invalid", "false");
          field.classList.remove("user-invalid-fallback");
          field.classList.add("user-valid-fallback");
          linkError(field, false);
        }
      });

      if (firstInvalid) {
        $(statusBox)
          .removeClass("form-status--success")
          .addClass("form-status--error is-visible")
          .text(
            "Please fix " +
              invalidCount +
              " highlighted " +
              (invalidCount === 1 ? "field" : "fields") +
              " before submitting."
          );
        firstInvalid.focus();
        return;
      }

      var senderName = $("#contact-name").val().trim();
      var senderEmail = $("#contact-email").val().trim();

      $(statusBox)
        .removeClass("form-status--error")
        .addClass("form-status--success is-visible")
        .html(
          "<strong>Frontend validation passed!</strong> Thank you, " +
            $("<div>").text(senderName).html() +
            " (" +
            $("<div>").text(senderEmail).html() +
            "). Note: This contact form is a frontend demonstration and does not send messages until a backend or email service is connected."
        );

      form.reset();
      fields.forEach(function (field) {
        touched.delete(field);
        field.setAttribute("aria-invalid", "false");
        field.classList.remove("user-invalid-fallback", "user-valid-fallback");
        linkError(field, false);
      });
    });

    $(form).on("reset", function () {
      setTimeout(function () {
        fields.forEach(function (field) {
          touched.delete(field);
          field.setCustomValidity("");
          field.setAttribute("aria-invalid", "false");
          field.classList.remove("user-invalid-fallback", "user-valid-fallback");
          linkError(field, false);
        });
        $(statusBox).removeClass("is-visible form-status--error form-status--success").text("");
      }, 0);
    });
  }

  // Initialize cleanly
  setCurrentYear();
  highlightActiveNav();

  if (window.jQuery) {
    window.jQuery(function ($) {
      initWithJQuery($);
    });
  } else {
    // Graceful vanilla fallback if jQuery CDN is unavailable offline
    document.addEventListener("DOMContentLoaded", function () {
      var navToggle = document.getElementById("nav-toggle");
      var navMenu = document.getElementById("primary-menu");
      if (navToggle && navMenu) {
        navToggle.addEventListener("click", function () {
          var expanded = navToggle.getAttribute("aria-expanded") === "true";
          navToggle.setAttribute("aria-expanded", expanded ? "false" : "true");
          navMenu.classList.toggle("is-open", !expanded);
        });
      }
      document.querySelectorAll("[data-print-btn]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          window.print();
        });
      });
    });
  }
})();
