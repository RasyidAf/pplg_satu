/**
 * animations.js — all GSAP animation + interactivity for the Digital Yearbook.
 *
 * Owned here:
 *  - Intro overlay timeline (narrative reveal) → auto-dismiss → hero reveal
 *  - Scroll reveals (section titles, dividers, per-card scroll story,
 *    teachers parallax + stagger, footer + map fade)
 *  - Polaroid rotation (static tilt applied before scrub timelines)
 *  - Student modal: open/close, content population, lazy private-data fetch,
 *    responsive (centered desktop / bottom-sheet mobile)
 *  - prefers-reduced-motion: skip intro, show all, no tweens
 *
 * IMPORTANT: GSAP is imported ONLY here (client-side <script>), never in
 * .astro frontmatter, to avoid the SSR registerPlugin breakage (astro #9553).
 * GSAP owns ALL polaroid transforms to prevent CSS/GSAP conflicts.
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import students from "../data/students.json";
import { roleLabel } from "../data/roles.js";

gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn: false });
ScrollTrigger.config({ ignoreMobileResize: true });

/* ------------------------------------------------------------------ */
/* Student lookup + private data (lazy-fetched for privacy)           */
/* ------------------------------------------------------------------ */
const studentsById = new Map(students.map((s) => [s.id, s]));

let privateDataCache = null;
async function loadPrivateData() {
  if (privateDataCache) return privateDataCache;
  try {
    const res = await fetch("/data/students-private.json");
    privateDataCache = await res.json();
    return privateDataCache;
  } catch (err) {
    console.warn("Gagal memuat data privat siswa:", err);
    return [];
  }
}

/* ------------------------------------------------------------------ */
/* Modal references                                                    */
/* ------------------------------------------------------------------ */
const overlay = document.getElementById("student-modal");
const modalContent = overlay ? overlay.querySelector(".modal-content") : null;
let currentStudentId = null;
let modalIsOpen = false;

const PHONE_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`;
const MAP_PIN_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-top:2px"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`;

function populateModal(student) {
  if (!overlay) return;
  const q = (sel) => overlay.querySelector(sel);

  q(".modal-name").textContent = student.name || `Absen ${student.absen}`;
  q(".modal-class").textContent = "PPLG 1";

  const roleEl = q(".modal-role");
  const label = roleLabel(student.role);
  if (label) {
    roleEl.textContent = label;
    roleEl.classList.remove("hidden");
  } else {
    roleEl.classList.add("hidden");
    roleEl.textContent = "";
  }

  const quoteEl = q(".modal-quote");
  if (student.quote) {
    quoteEl.textContent = `\u201C${student.quote}\u201D`;
    quoteEl.classList.remove("hidden");
  } else {
    quoteEl.textContent = "";
    quoteEl.classList.add("hidden");
  }

  const igLink = q(".modal-instagram");
  if (student.instagram) {
    igLink.href = `https://instagram.com/${student.instagram}`;
    q(".modal-instagram-handle").textContent = `@${student.instagram}`;
    igLink.classList.remove("hidden");
  } else {
    igLink.classList.add("hidden");
    q(".modal-instagram-handle").textContent = "";
  }

  const photoImg = q(".modal-photo-img");
  const initialEl = q(".modal-initial");

  if (student.photo) {
    photoImg.src = student.photo;
    photoImg.alt = `Foto ${student.name || ""}`;
    photoImg.classList.remove("hidden");
    initialEl.classList.add("hidden");
  } else {
    photoImg.classList.add("hidden");
    photoImg.src = "";
    photoImg.alt = "";
    initialEl.classList.add("hidden");
    initialEl.textContent = "";
  }
}

function renderPrivate(phone, address) {
  if (!overlay) return;
  const container = overlay.querySelector(".modal-private");
  container.innerHTML = "";

  if (phone) {
    const telHref = `tel:${phone.replace(/[^0-9+]/g, "")}`;
    const a = document.createElement("a");
    a.href = telHref;
    a.className =
      "flex items-center justify-center sm:justify-start gap-2.5 text-mocha text-sm hover:text-rose transition-colors";
    a.innerHTML = `${PHONE_ICON}<span>${phone}</span>`;
    container.appendChild(a);
  }
  if (address) {
    const p = document.createElement("p");
    p.className = "flex items-start justify-center sm:justify-start gap-2.5 text-mocha text-sm";
    p.innerHTML = `${MAP_PIN_ICON}<span class="text-left">${address}</span>`;
    container.appendChild(p);
  }
}

function clearPrivate() {
  if (!overlay) return;
  overlay.querySelector(".modal-private").innerHTML = "";
}

/* ------------------------------------------------------------------ */
/* Modal open / close                                                  */
/* ------------------------------------------------------------------ */
function openModal(studentId) {
  const student = studentsById.get(studentId);
  if (!student || !overlay || !modalContent) return;

  currentStudentId = studentId;
  modalIsOpen = true;
  populateModal(student);

  overlay.style.display = "flex";
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // Lazy-load private data; only inject if still showing the same student.
  loadPrivateData().then((data) => {
    if (currentStudentId !== studentId) return;
    const priv = data.find((p) => p.id === studentId);
    if (priv) renderPrivate(priv.phone, priv.address);
  });

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    gsap.set(overlay, { opacity: 1 });
    gsap.set(modalContent, { opacity: 1, scale: 1, y: 0, yPercent: 0 });
    return;
  }

  gsap.fromTo(
    overlay,
    { opacity: 0 },
    { opacity: 1, duration: 0.25, ease: "power2.out" }
  );
  gsap.fromTo(
    modalContent,
    { scale: 0.92, opacity: 0, y: 20 },
    { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.4)" }
  );
}

function closeModal() {
  if (!overlay || !modalContent || !modalIsOpen) return;
  modalIsOpen = false;
  currentStudentId = null;
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    overlay.style.display = "none";
    clearPrivate();
    return;
  }

  gsap.to(modalContent, {
    scale: 0.95,
    opacity: 0,
    y: 10,
    duration: 0.2,
    ease: "power2.in",
  });
  gsap.to(overlay, {
    opacity: 0,
    duration: 0.2,
    onComplete: () => {
      overlay.style.display = "none";
      clearPrivate();
    },
  });
}

/* ------------------------------------------------------------------ */
/* Card interaction wiring                                            */
/* ------------------------------------------------------------------ */
function attachCardInteractions() {
  if (!overlay) return;

  document.querySelectorAll(".polaroid-card").forEach((card) => {
    const id = card.dataset.studentId;
    card.addEventListener("click", (e) => {
      // Let the Instagram link work without opening the modal.
      if (e.target.closest("[data-instagram]")) return;
      openModal(id);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(id);
      }
    });
  });

  document.querySelectorAll(".teacher-card").forEach((card) => {
    card.addEventListener("click", () => {
      const isMobile = window.matchMedia("(max-width: 639px)").matches;
      if (isMobile) {
        const inner = card.querySelector(".teacher-card-inner");
        if (inner) inner.classList.toggle("is-flipped");
      }
    });
  });

  overlay.querySelector(".modal-close")?.addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalIsOpen) closeModal();
  });
}

/* ------------------------------------------------------------------ */
/* Polaroid rotation (static tilt — GSAP owns ALL transforms)          */
/* ------------------------------------------------------------------ */
function applyPolaroidRotation() {
  document.querySelectorAll(".polaroid-card").forEach((card, i) => {
    const pos = i + 1; // 1-based, matches nth-child
    let rot = 0;
    if (pos % 3 === 0) rot = 2;
    else if (pos % 2 === 1) rot = 1;
    else rot = -1;
    card.style.setProperty("--base-rot", `${rot}deg`);
  });
}

/* ------------------------------------------------------------------ */
/* Student grid: per-card scroll story (enter → active → exit)        */
/* ------------------------------------------------------------------ */
function initStudentStoryScroll() {
  applyPolaroidRotation(); // base tilt FIRST so it composes with the scrub timelines
  const isMobile = window.matchMedia("(max-width: 639px)").matches;
  if (isMobile) {
    // Mobile performance optimization: avoid 34 heavy continuous scrub timelines.
    // Instead, trigger lightweight entrance tweens as cards scroll into the viewport.
    gsap.utils.toArray(".polaroid-card").forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 28,
        scale: 0.96,
        duration: 0.45,
        ease: "power2.out",
      });
    });
    return;
  }
  const dist = 100;
  gsap.utils.toArray(".polaroid-card").forEach((card, i) => {
    const dir = i % 2 === 0 ? -1 : 1; // even DOM index: from LEFT; odd: from RIGHT
    const tl = gsap.timeline({
      scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 },
    });
    tl.fromTo(
      card,
      { autoAlpha: 0, x: dir * dist, scale: 0.95 },
      { autoAlpha: 1, x: 0, scale: 1, ease: "power2.out", duration: 0.4 }
    ).to(
      card,
      { autoAlpha: 0, x: dir * dist, scale: 0.95, ease: "power2.in", duration: 0.4 },
      0.6
    );
  });
}

/* ------------------------------------------------------------------ */
/* Reduced-motion setup                                               */
/* ------------------------------------------------------------------ */
function setupReducedMotion() {
  const intro = document.querySelector(".intro-overlay");
  if (intro) intro.style.display = "none";

  // Everything visible, no transforms from GSAP (CSS nth-child rotation applies).
  gsap.set(
    ".hero-eyebrow, .hero-title, .hero-title-year, .hero-tagline, .hero-scroll-indicator",
    { opacity: 1, y: 0 }
  );
  gsap.set(".section-title", { opacity: 1, y: 0 });
  gsap.set(".section-divider", { opacity: 1, scaleX: 1 });
  gsap.set(".polaroid-card", { autoAlpha: 1, x: 0, y: 0, scale: 1 });
  gsap.set(".teacher-card", { opacity: 1, y: 0, scale: 1 });
  gsap.set(".footer-content, .map-embed", { opacity: 1, y: 0, scale: 1 });

  attachCardInteractions();
}

/* ------------------------------------------------------------------ */
/* Full experience                                                    */
/* ------------------------------------------------------------------ */
function setupFullExperience() {
  // Pre-hide hero so it never flashes during the intro overlay fade-out.
  gsap.set(
    ".hero-eyebrow, .hero-title, .hero-title-year, .hero-tagline, .hero-scroll-indicator",
    { opacity: 0, y: 24 }
  );

  // Lock scroll during the cinematic intro so the hero is the first thing seen
  // (released in the intro timeline's onComplete).
  window.scrollTo(0, 0);
  document.body.style.overflow = "hidden";

  // --- Hero timeline (paused; played by intro onComplete) ---
  const heroTl = gsap.timeline({ paused: true, delay: 0.1 });
  heroTl
    .to(".hero-eyebrow", { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" })
    .to(
      ".hero-title",
      { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" },
      "-=0.4"
    )
    .to(
      ".hero-title-year",
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
      "-=0.5"
    )
    .to(
      ".hero-tagline",
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      "-=0.4"
    )
    .to(
      ".hero-scroll-indicator",
      { opacity: 1, duration: 0.5 },
      "-=0.2"
    );

  // --- Intro timeline ---
  const overlayEl = document.querySelector(".intro-overlay");
  if (!overlayEl) return;

  // Initial state for main content (hidden/filtered)
  gsap.set("#main-content", { 
    filter: "grayscale(100%) sepia(50%) brightness(2) contrast(1.5)",
    opacity: 0
  });

  // --- Intro timeline ---
  const introTl = gsap.timeline({
    onComplete: () => {
      document.body.style.overflow = ""; // release scroll lock
      heroTl.play();
      ScrollTrigger.refresh();
      overlayEl.style.display = "none";
    },
  });

  introTl.fromTo(
    ".intro-line-1",
    { autoAlpha: 0, y: 16 },
    { autoAlpha: 1, y: 0, duration: 1.2, ease: "power2.out" }
  )
    .to(".intro-line-1", { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" }, "+=0.5")
    // Line 2
    .fromTo(
      ".intro-line-2",
      { autoAlpha: 0, y: 16 },
      { autoAlpha: 1, y: 0, duration: 1.2, ease: "power2.out" }
    )
    .to(".intro-line-2", { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" }, "+=0.5")
    
    // Flash effect (shutter)
    .to(".intro-overlay", {
      backgroundColor: "#ffffff",
      duration: 0.15,
      ease: "power2.in",
    })
    
    // Fade out overlay & Develop main content
    .add("develop")
    .to(".intro-overlay", {
      autoAlpha: 0,
      duration: 1.5,
      ease: "power2.out",
    }, "develop")
    .to("#main-content", {
      opacity: 1,
      duration: 0.1,
    }, "develop")
    .to("#main-content", {
      filter: "grayscale(0%) sepia(0%) brightness(1) contrast(1)",
      duration: 2.5,
      ease: "power3.out",
      clearProps: "filter"
    }, "develop");

  // --- Section title reveals ---
  gsap.utils.toArray(".section-title").forEach((title) => {
    gsap.from(title, {
      scrollTrigger: {
        trigger: title,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      y: 28,
      duration: 0.7,
      ease: "power2.out",
    });
  });

  // --- Divider "grow from left" ---
  gsap.utils.toArray(".section-divider").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.8,
      ease: "power2.out",
    });
  });

  // --- Student grid: per-card scroll story (replaces one-shot stagger) ---
  initStudentStoryScroll();

  // --- Teachers parallax title + stagger cards ---
  gsap.from(".teachers-title", {
    scrollTrigger: {
      trigger: ".teachers-section",
      start: "top 80%",
      scrub: 1.5,
    },
    y: 40,
    opacity: 0,
  });

  gsap.from(".teacher-card", {
    scrollTrigger: {
      trigger: ".teachers-section",
      start: "top 70%",
      toggleActions: "play none none none",
    },
    opacity: 0,
    y: 50,
    scale: 0.95,
    stagger: 0.2,
    duration: 0.65,
    ease: "power2.out",
  });

  // --- Footer + map fade up ---
  gsap.from(".footer-content", {
    scrollTrigger: {
      trigger: ".footer",
      start: "top 85%",
      toggleActions: "play none none none",
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power1.out",
  });

  gsap.from(".map-embed", {
    scrollTrigger: {
      trigger: ".map-embed",
      start: "top 85%",
      toggleActions: "play none none none",
    },
    opacity: 0,
    scale: 0.97,
    duration: 0.9,
    ease: "power2.out",
  });

  attachCardInteractions();
}

/* ------------------------------------------------------------------ */
/* Boot — matchMedia drives reduced-motion vs full experience        */
/* ------------------------------------------------------------------ */
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: reduce)", setupReducedMotion);
mm.add("(prefers-reduced-motion: no-preference)", setupFullExperience);
