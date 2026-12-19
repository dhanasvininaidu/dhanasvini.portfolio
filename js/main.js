/**
 * Main UI Controller — Navigation, Scroll-Spy, Reveals, Contacts & Resume
 * Reads centralized contact & resume settings from window.PORTFOLIO_CONFIG.
 */

(function () {
  const config = window.PORTFOLIO_CONFIG || {};
  const contact = config.contact || {};
  const resumeCfg = config.resume || {};

  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3400);
  }

  // Header scroll state
  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
  }
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  // Personal Portrait Graceful Fallback (assets/profile.jpg)
  const profilePhoto = document.getElementById("profilePhoto");
  const portraitFallback = document.getElementById("portraitFallback");

  function showPortraitFallback() {
    if (profilePhoto) profilePhoto.hidden = true;
    if (portraitFallback) portraitFallback.hidden = false;
  }

  function showPortraitImage() {
    if (profilePhoto) profilePhoto.hidden = false;
    if (portraitFallback) portraitFallback.hidden = true;
  }

  if (profilePhoto && portraitFallback) {
    profilePhoto.addEventListener("load", () => {
      if (profilePhoto.naturalWidth > 0) {
        showPortraitImage();
      } else {
        showPortraitFallback();
      }
    });
    profilePhoto.addEventListener("error", showPortraitFallback);

    if (profilePhoto.complete) {
      if (profilePhoto.naturalWidth > 0) {
        showPortraitImage();
      } else {
        showPortraitFallback();
      }
    }
  }

  // Mobile Drawer with focus & inert management
  function setMenuOpen(open, restoreFocus) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileDrawer.inert = !open;
    document.body.classList.toggle("nav-open", open);

    if (open) {
      const firstLink = mobileDrawer.querySelector("a");
      if (firstLink) firstLink.focus();
    } else if (restoreFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && mobileDrawer) {
    mobileDrawer.inert = true;

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen, false);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false, false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileDrawer.classList.contains("open")) {
        setMenuOpen(false, true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && mobileDrawer.classList.contains("open")) {
        setMenuOpen(false, false);
      }
    });
  }

  // Active Navigation Scroll-Spy
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav a, .mobile-nav-list a"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );
    sections.forEach((section) => spyObserver.observe(section));
  }

  // Subtle Scroll Reveals
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.06,
      }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // Centralize Contact & Social Links via data-contact attributes
  const email = contact.email || "";
  const github = contact.github || "";
  const linkedin = contact.linkedin || "";

  document.querySelectorAll('[data-contact="email-link"]').forEach((el) => {
    if (email) {
      el.setAttribute("href", `mailto:${email}`);
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });

  document.querySelectorAll('[data-contact="email-text"]').forEach((el) => {
    if (email) el.textContent = email;
  });

  document.querySelectorAll('[data-contact="github-link"]').forEach((el) => {
    if (github) {
      el.setAttribute("href", github);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });

  document.querySelectorAll('[data-contact="github-text"]').forEach((el) => {
    if (github) {
      el.textContent = github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
    }
  });

  document.querySelectorAll('[data-contact="linkedin-link"]').forEach((el) => {
    if (linkedin) {
      el.setAttribute("href", linkedin);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });

  document.querySelectorAll('[data-contact="linkedin-text"]').forEach((el) => {
    if (linkedin) {
      el.textContent = linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
    }
  });

  // Owner-only authenticated GitHub repository shortcut
  const ownerEditUrl = config.ownerEditUrl || "";
  document.querySelectorAll("[data-owner-link]").forEach((el) => {
    if (ownerEditUrl) {
      el.setAttribute("href", ownerEditUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });

  // Copy Email Button
  const emailCopyBtn = document.getElementById("contactEmailCopyBtn");
  if (emailCopyBtn && email) {
    emailCopyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email address copied to clipboard.");
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  // Resume: Gracefully hide download action if real PDF is not enabled
  const resumeDownloadBtn = document.getElementById("resumeDownloadBtn");
  const resumeRequestBtn = document.getElementById("resumeRequestBtn");
  const resumeHint = document.getElementById("resumeHint");

  if (resumeCfg.enabled && resumeCfg.filePath) {
    if (resumeDownloadBtn) {
      resumeDownloadBtn.setAttribute("href", resumeCfg.filePath);
      resumeDownloadBtn.setAttribute("download", resumeCfg.fileName || "Dhanasvini_Naidu_Resume.pdf");
      resumeDownloadBtn.hidden = false;
    }
    if (resumeRequestBtn) {
      resumeRequestBtn.hidden = true;
    }
    if (resumeHint) {
      resumeHint.textContent = "PDF resume ready for download.";
    }
  } else {
    if (resumeDownloadBtn) {
      resumeDownloadBtn.hidden = true;
    }
    if (resumeRequestBtn && email) {
      resumeRequestBtn.setAttribute(
        "href",
        `mailto:${email}?subject=${encodeURIComponent("Resume Request — Dhanasvini Naidu")}`
      );
      resumeRequestBtn.hidden = false;
    }
    if (resumeHint) {
      resumeHint.textContent =
        resumeCfg.unavailableMessage ||
        "Resume PDF is currently being updated. Request a copy via email.";
    }
  }
})();
