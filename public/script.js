/* ════════════════════════════════════════════
   JOSHNA DOKUPARTHI — PORTFOLIO SCRIPT
════════════════════════════════════════════ */

/* ── THEME ── */
(function () {
  const saved = localStorage.getItem("jd-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  const icon = document.getElementById("themeIcon");
  if (icon) icon.className = saved === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
})();

document.getElementById("themeToggle").addEventListener("click", () => {
  const html  = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  const next  = isDark ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("jd-theme", next);
  document.getElementById("themeIcon").className =
    next === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
});

/* ── CUSTOM CURSOR ── */
const dot  = document.getElementById("cursorDot");
const ring = document.getElementById("cursorRing");
let mx = -200, my = -200, rx = -200, ry = -200;

document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });

(function animCursor() {
  // Dot snaps
  dot.style.left  = mx + "px";
  dot.style.top   = my + "px";
  // Ring lags
  rx += (mx - rx) * 0.14;
  ry += (my - ry) * 0.14;
  ring.style.left = rx + "px";
  ring.style.top  = ry + "px";
  requestAnimationFrame(animCursor);
})();

// Enlarge ring on interactive elements
document.querySelectorAll("a, button, input, textarea, .card-hover, .filter-btn")
  .forEach(el => {
    el.addEventListener("mouseenter", () => {
      ring.style.width  = "54px";
      ring.style.height = "54px";
      ring.style.borderColor = "rgba(45,212,191,.7)";
    });
    el.addEventListener("mouseleave", () => {
      ring.style.width  = "36px";
      ring.style.height = "36px";
      ring.style.borderColor = "rgba(45,212,191,.5)";
    });
  });

/* ── NAV — scroll behaviour ── */
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  // Scrolled class
  navbar.classList.toggle("scrolled", window.scrollY > 40);

  // Active link
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 180) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});

/* ── MOBILE DRAWER ── */
const hamburger     = document.getElementById("hamburger");
const mobileDrawer  = document.getElementById("mobileDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");

function openDrawer() {
  mobileDrawer.classList.add("open");
  drawerOverlay.classList.add("open");
  hamburger.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeDrawer() {
  mobileDrawer.classList.remove("open");
  drawerOverlay.classList.remove("open");
  hamburger.classList.remove("open");
  document.body.style.overflow = "";
}
hamburger.addEventListener("click", () => {
  mobileDrawer.classList.contains("open") ? closeDrawer() : openDrawer();
});
window.closeDrawer = closeDrawer;

/* ── TYPING EFFECT ── */
const ROLES = [
  "AI/ML Developer",
  "Full-Stack Developer",
  "Problem Solver",
  "Tech Innovator",
  "React Developer"
];
let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById("typedText");

function type() {
  const word = ROLES[roleIdx % ROLES.length];
  if (!deleting) {
    typedEl.textContent = word.slice(0, ++charIdx);
    if (charIdx === word.length) {
      setTimeout(() => { deleting = true; type(); }, 1600);
      return;
    }
  } else {
    typedEl.textContent = word.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx++;
    }
  }
  setTimeout(type, deleting ? 42 : 85);
}
type();

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll(".reveal");
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings
      const siblings = [...entry.target.parentElement.querySelectorAll(".reveal:not(.visible)")];
      const delay = siblings.indexOf(entry.target) * 0.1;
      entry.target.style.transitionDelay = delay + "s";
      entry.target.classList.add("visible");
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObs.observe(el));

/* ── SKILL BARS — animate when visible ── */
const skillBars = document.querySelectorAll(".sb-fill");
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const w = entry.target.dataset.w;
      // small delay so reveal animation finishes first
      setTimeout(() => {
        entry.target.style.width = w + "%";
      }, 300);
      barObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

skillBars.forEach(bar => barObs.observe(bar));

/* ── PROJECT FILTER ── */
const filterBtns  = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Active state
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const match = filter === "All" || card.dataset.cat === filter;
      card.style.display = match ? "" : "none";
      // Re-trigger reveal on shown cards
      if (match) {
        card.classList.remove("visible");
        setTimeout(() => card.classList.add("visible"), 50);
      }
    });
  });
});

/* ── CONTACT FORM ── */
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  this.style.display = "none";
  const success = document.getElementById("formSuccess");
  success.style.display = "block";
  setTimeout(() => {
    success.style.display = "none";
    this.style.display = "";
    this.reset();
  }, 4000);
});

/* ── SMOOTH ANCHOR ── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});