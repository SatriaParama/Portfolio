// Auto-update year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal using IntersectionObserver
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // only animate once per element
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((el) => observer.observe(el));

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const nav = document.querySelector(".nav");

navToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Close nav after clicking a menu item (mobile)
document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// Simulated form submission (no backend)
const form = document.querySelector(".contact-form");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusText.textContent = "Sending...";
  setTimeout(() => {
    statusText.textContent =
      "Thank you! Your message has been sent (simulation).";
    form.reset();
  }, 1200);
});

// Subtle parallax effect on orbit background
const bgOrbit = document.querySelector(".bg-orbit");

window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 16;
  const y = (e.clientY / window.innerHeight - 0.5) * 16;
  bgOrbit.style.transform = `translate3d(${x}px, ${y}px, 0)`;
});

// ==============================
// SCROLL TO TOP BUTTON
// ==============================
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 350) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// THEME TOGGLE (DARK / LIGHT)
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// check saved preference from localStorage / system
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
} else {
  // optional: follow system preference
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  root.setAttribute("data-theme", prefersLight ? "light" : "dark");
}

// set initial icon
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateThemeIcon();
});

function updateThemeIcon() {
  const theme = root.getAttribute("data-theme");
  if (!themeToggle) return;
  themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";
}

// NAVBAR ACTIVE STATE (SCROLLSPY)
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a[href^='#']");

let currentActiveLink = null;

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        const newActive = document.querySelector(`.nav a[href="#${id}"]`);

        if (!newActive) return;

        if (currentActiveLink) {
          currentActiveLink.classList.remove("active");
        }

        newActive.classList.add("active");
        currentActiveLink = newActive;
      }
    });
  },
  {
    threshold: 0.5,
  }
);

sections.forEach((section) => navObserver.observe(section));

// ==============================
// PARALLAX BACKGROUND PER SECTION
// ==============================
const parallaxSections = document.querySelectorAll(".section");

function updateParallax() {
  const viewportHeight = window.innerHeight;

  parallaxSections.forEach((section, index) => {
    const rect = section.getBoundingClientRect();
    const sectionCenter = rect.top + rect.height / 2;
    const distanceFromCenter = sectionCenter - viewportHeight / 2;

    // Larger factor = stronger parallax effect
    const speed = 0.12 + index * 0.02; // each section has slightly different speed
    const offset = -distanceFromCenter * speed * 0.15;

    section.style.setProperty("--bg-offset", `${offset}px`);
  });
}

window.addEventListener("scroll", updateParallax);
window.addEventListener("resize", updateParallax);

// call once on initial load
updateParallax();
