import "./styles.css";

import { Navbar } from "./components/navbar.js";
import { Hero } from "./components/hero.js";
import { Stats } from "./components/stats.js";
import { About } from "./components/about.js";
import { Services } from "./components/services.js";
import { LocalSEO } from "./components/local-seo.js";
import { Portfolio } from "./components/portfolio.js";
import { Testimonials } from "./components/testimonials.js";
import { WeddingLanding } from "./components/wedding-landing.js";
import { Booking } from "./components/booking.js";
import { Contact } from "./components/contact.js";
import { MapSection } from "./components/map.js";
import { Footer } from "./components/footer.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <a href="#main-content" class="skip-link">Skip to main content</a>
  ${Navbar()}
  <main id="main-content" class="pt-20">
    ${Hero()}
    ${Stats()}
    ${About()}
    ${Services()}
    ${LocalSEO()}
    ${Portfolio()}
    ${Testimonials()}
    ${WeddingLanding()}
    ${Booking()}
    ${Contact()}
    ${MapSection()}
  </main>
  ${Footer()}
  <button id="back-to-top" class="back-to-top" type="button" aria-label="Back to top">Top</button>
`;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const GOOGLE_SHEETS_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbxObEtZkLG_bVlB9_VuZDhX07jfypbpbQqGw9zqQ9apA_wslQv69Ut98kOgSA33UHDs/exec";

function setupHeaderState() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 14);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupMobileMenu() {
  const button = document.getElementById("menu-button");
  const drawer = document.getElementById("mobile-menu");
  const openText = button?.querySelector(".menu-open");
  const closeText = button?.querySelector(".menu-close");

  if (!button || !drawer) return;

  const setState = (open) => {
    button.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.hidden = !open;
    drawer.classList.toggle("invisible", !open);
    drawer.classList.toggle("opacity-0", !open);
    drawer.classList.toggle("opacity-100", open);
    openText?.classList.toggle("hidden", open);
    closeText?.classList.toggle("hidden", !open);
  };

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    setState(!isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setState(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) setState(false);
  });
}

function setupScrollSpy() {
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = links
    .map((link) => document.getElementById(link.dataset.target))
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;
        links.forEach((link) => {
          const active = link.dataset.target === id;
          link.classList.toggle("is-active", active);
          link.setAttribute("aria-current", active ? "page" : "false");
        });
      });
    },
    {
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0.01,
    },
  );

  sections.forEach((section) => observer.observe(section));
}

function setupBackToTop() {
  const button = document.getElementById("back-to-top");
  if (!button) return;

  const toggle = () => {
    const show = window.scrollY > 500;
    button.classList.toggle("is-visible", show);
  };

  window.addEventListener("scroll", toggle, { passive: true });
  toggle();

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}

function setupRevealAnimations() {
  const revealItems = [...document.querySelectorAll(".reveal")];

  if (reduceMotion) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          window.setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

function setupPortfolioFilters() {
  const filters = document.querySelectorAll(".portfolio-filter");
  const cards = document.querySelectorAll(".portfolio-card");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      filters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      cards.forEach((card) => {
        const show = selected === "All" || card.dataset.category === selected;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  document.querySelectorAll(".portfolio-preview img").forEach((image) => {
    image.addEventListener("error", () => {
      const fallback = image.getAttribute("data-fallback");
      if (fallback && image.src !== fallback) image.src = fallback;
    });
  });
}

function setupTestimonials() {
  const items = [...document.querySelectorAll(".testimonial-item")];
  const dotsWrap = document.querySelector(".testimonial-dots");
  const prev = document.querySelector(".testimonial-prev");
  const next = document.querySelector(".testimonial-next");

  if (!items.length || !dotsWrap) return;

  let index = 0;
  let timer;

  dotsWrap.innerHTML = items
    .map(
      (_, i) =>
        `<button class="testimonial-dot ${
          i === 0 ? "is-active" : ""
        }" aria-label="Go to testimonial ${i + 1}" aria-pressed="${
          i === 0
        }"></button>`,
    )
    .join("");

  const dots = [...dotsWrap.querySelectorAll(".testimonial-dot")];

  const show = (nextIndex) => {
    index = (nextIndex + items.length) % items.length;

    items.forEach((item, i) => {
      item.classList.toggle("is-active", i === index);
    });

    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-pressed", String(active));
    });
  };

  dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
  prev?.addEventListener("click", () => show(index - 1));
  next?.addEventListener("click", () => show(index + 1));

  if (!reduceMotion) {
    timer = window.setInterval(() => show(index + 1), 8000);

    const slider = document.querySelector(".testimonial-slider");
    slider?.addEventListener("mouseenter", () => window.clearInterval(timer));
    slider?.addEventListener("mouseleave", () => {
      timer = window.setInterval(() => show(index + 1), 8000);
    });
  }
}

function setupBookingForm() {
  const form = document.getElementById("booking-form");
  const feedback = document.getElementById("booking-feedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    if (
      !GOOGLE_SHEETS_WEB_APP_URL ||
      GOOGLE_SHEETS_WEB_APP_URL.includes("PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE")
    ) {
      feedback.textContent =
        "Google Sheets not connected yet. Please add your Apps Script Web App URL in src/main.js.";
      return;
    }

    const payload = Object.fromEntries(new FormData(form).entries());

    feedback.textContent = "Submitting...";

    try {
      const res = await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
        method: "POST",
        mode: "cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data && data.ok) {
        feedback.textContent =
          "Booking confirmed! Thank you  we will reach out shortly.";
        form.reset();
      } else {
        feedback.textContent =
          "Submission failed. Please try again or call +91 9336981925.";
      }
    } catch {
      feedback.textContent =
        "Submission failed. Please try again or call +91 9336981925.";
    }
  });
}

function setupFooterYear() {
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
}

setupHeaderState();
setupMobileMenu();
setupScrollSpy();
setupBackToTop();
setupRevealAnimations();
setupPortfolioFilters();
setupTestimonials();
setupBookingForm();
setupFooterYear();
