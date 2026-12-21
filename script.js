/* ==========================================================================
   FERNANDO MARTINEZ — PORTFOLIO SCRIPTS
   ========================================================================== */

/**
 * --------------------------------------------------------------------------
 * 1. PROJECT CASE STUDY LINKS
 * Replace the placeholder strings below with your live project URLs.
 * To add another project in the future (e.g., Markefer):
 *   1) Add its key & URL here.
 *   2) Duplicate a <article class="project-card"> block in index.html.
 * --------------------------------------------------------------------------
 */
const PROJECT_LINKS = {
  grisino: "https://ferepo.github.io/grisinoportfolio/",
  luvan: "https://ferepo.github.io/luvanportfolio/",
  stuff: "https://ferepo.github.io/stuffportfolio/"
  // Future addition example:
  // markefer: "PASTE_MARKEFER_URL_HERE"
};

/**
 * --------------------------------------------------------------------------
 * 2. CONTACT LINKS
 * Replace the placeholder strings below with your real contact details:
 *   - email: e.g., "fernando@example.com" (mailto: is added automatically)
 *   - linkedin, upwork, whatsapp, instagram: full https:// URLs
 * --------------------------------------------------------------------------
 */
const CONTACT_LINKS = {
  email: "mailto:fernamartinez98@gmail.com",
  linkedin: "https://www.linkedin.com/in/fernandomartinez98/",
  upwork: "https://www.upwork.com/freelancers/~01e43360015c39bd3b?mp_source=share",
  whatsapp: "https://api.whatsapp.com/send/?phone=111562661998&text&type=phone_number&app_absent=0",
  instagram: "https://www.instagram.com/fermartin.g/"
};

/* ==========================================================================
   HELPERS
   ========================================================================== */

function isPlaceholderValue(value) {
  if (!value || typeof value !== "string") return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /^(PASTE_.*_URL_HERE|YOUR_.*_HERE)$/i.test(trimmed);
}

function formatContactHref(key, rawValue) {
  const value = rawValue.trim();
  if (key === "email" && !value.toLowerCase().startsWith("mailto:")) {
    return `mailto:${value}`;
  }
  return value;
}

let noticeTimeoutId = null;

function showPlaceholderNotice(message) {
  const notice = document.getElementById("link-notice");
  if (!notice) return;

  notice.textContent = message;
  notice.hidden = false;

  if (noticeTimeoutId) {
    window.clearTimeout(noticeTimeoutId);
  }

  noticeTimeoutId = window.setTimeout(() => {
    notice.hidden = true;
  }, 3600);
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

document.documentElement.classList.add("js-ready");

document.addEventListener("DOMContentLoaded", () => {
  initHeaderAndNavigation();
  initSmoothScrollLinks();
  initProjectLinks();
  initContactLinks();
  initScrollReveal();
});

/* ==========================================================================
   HEADER, MOBILE MENU & ACTIVE NAVIGATION
   ========================================================================== */

function initHeaderAndNavigation() {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("primary-navigation");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  const setMenuOpen = (isOpen) => {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    siteNav.classList.toggle("is-open", isOpen);
  };

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 780) {
        setMenuOpen(false);
      }
    });
  }

  // Highlight active section in navigation
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeId);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/* ==========================================================================
   SMOOTH SCROLLING
   ========================================================================== */

function initSmoothScrollLinks() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollBehavior = prefersReducedMotion ? "auto" : "smooth";
  const anchorLinks = document.querySelectorAll(
    'a[href^="#"]:not([data-project-link]):not([data-contact-link])'
  );

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      if (link.classList.contains("back-to-top") || targetId === "#top") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: scrollBehavior });
        return;
      }

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: scrollBehavior,
        block: "start"
      });
    });
  });
}

/* ==========================================================================
   SELECTED PROJECTS LINKS & FULL-CARD INTERACTION
   ========================================================================== */

function initProjectLinks() {
  const projectCards = document.querySelectorAll(".project-card[data-project]");

  projectCards.forEach((card) => {
    const projectKey = card.getAttribute("data-project");
    if (!projectKey) return;

    const url = PROJECT_LINKS[projectKey];
    const configured = !isPlaceholderValue(url);
    const links = card.querySelectorAll(`[data-project-link="${projectKey}"]`);
    const titleEl = card.querySelector(".project-title-link");
    const projectName = titleEl ? titleEl.textContent.trim() : projectKey;

    links.forEach((anchor) => {
      if (configured) {
        anchor.setAttribute("href", url.trim());
        anchor.setAttribute("target", "_blank");
        anchor.setAttribute("rel", "noopener noreferrer");
      } else {
        anchor.setAttribute("href", "#projects");
        anchor.setAttribute("aria-disabled", "true");
        anchor.addEventListener("click", (event) => {
          event.preventDefault();
          showPlaceholderNotice(
            `${projectName} case study link is not configured yet. Update PROJECT_LINKS.${projectKey} in script.js.`
          );
        });
      }
    });

    // Make the entire card clickable without interfering with text selection or direct link clicks
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;

      const selection = window.getSelection();
      if (selection && selection.toString().length > 0) return;

      if (configured) {
        window.open(url.trim(), "_blank", "noopener,noreferrer");
      } else {
        showPlaceholderNotice(
          `${projectName} case study link is not configured yet. Update PROJECT_LINKS.${projectKey} in script.js.`
        );
      }
    });
  });
}

/* ==========================================================================
   CONTACT LINKS
   ========================================================================== */

function initContactLinks() {
  const contactAnchors = document.querySelectorAll("[data-contact-link]");

  contactAnchors.forEach((anchor) => {
    const key = anchor.getAttribute("data-contact-link");
    if (!key) return;

    const rawValue = CONTACT_LINKS[key];
    const configured = !isPlaceholderValue(rawValue);
    const labelEl = anchor.querySelector(".contact-link-name");
    const channelName = labelEl ? labelEl.textContent.trim() : key;

    if (configured) {
      const href = formatContactHref(key, rawValue);
      anchor.setAttribute("href", href);

      if (key !== "email") {
        anchor.setAttribute("target", "_blank");
        anchor.setAttribute("rel", "noopener noreferrer");
      }
    } else {
      anchor.setAttribute("href", "#contact");
      anchor.setAttribute("aria-disabled", "true");
      anchor.addEventListener("click", (event) => {
        event.preventDefault();
        showPlaceholderNotice(
          `${channelName} link is not configured yet. Update CONTACT_LINKS.${key} in script.js.`
        );
      });
    }
  });
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================================== */

function initScrollReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealItems.forEach((el) => revealObserver.observe(el));
}
