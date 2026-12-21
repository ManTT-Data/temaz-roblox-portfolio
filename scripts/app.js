import { PROFILE, VIDEOS, PIPELINE, EXPERIENCE, SKILLS } from "./data.js";

const ICON_PLAY = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>`;
const ICON_SPARK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z"/></svg>`;

let activeHeroIndex = 0;
let activeGenre = "All";
let activeSkillTier = "All";
let currentModalIndex = 0;

// DOM refs
const heroStage = document.getElementById("heroStage");
const heroPoster = document.getElementById("heroPoster");
const heroPreviewVideo = document.getElementById("heroPreviewVideo");
const heroGenreTag = document.getElementById("heroGenreTag");
const heroDurationTag = document.getElementById("heroDurationTag");
const heroCaptionId = document.getElementById("heroCaptionId");
const heroCaptionTitle = document.getElementById("heroCaptionTitle");
const heroCaptionHook = document.getElementById("heroCaptionHook");
const heroSwitcher = document.getElementById("heroSwitcher");
const heroStatsEl = document.getElementById("heroStats");

const genreFiltersEl = document.getElementById("genreFilters");
const videoGridEl = document.getElementById("videoGrid");
const pipelineGridEl = document.getElementById("pipelineGrid");
const aboutBioEl = document.getElementById("aboutBio");
const specialtiesEl = document.getElementById("specialtyChips");
const experienceListEl = document.getElementById("experienceList");
const skillFiltersEl = document.getElementById("skillFilters");
const skillsGridEl = document.getElementById("skillsGrid");

// Modal DOM refs
const modalBackdrop = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const modalGenre = document.getElementById("modalGenre");
const modalSlug = document.getElementById("modalSlug");
const modalTitle = document.getElementById("modalTitle");
const modalDuration = document.getElementById("modalDuration");
const modalResolution = document.getElementById("modalResolution");
const modalSynopsis = document.getElementById("modalSynopsis");
const modalTwist = document.getElementById("modalTwist");
const modalHighlights = document.getElementById("modalHighlights");
const modalPlaylist = document.getElementById("modalPlaylist");
const modalPrevBtn = document.getElementById("modalPrevBtn");
const modalNextBtn = document.getElementById("modalNextBtn");
const modalCloseBtn = document.getElementById("modalCloseBtn");

const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* ============================================================
   HERO RENDERING & INTERACTIVE VIEWPORT SWITCHER
   ============================================================ */
function renderHeroStats() {
  heroStatsEl.innerHTML = PROFILE.stats
    .map(
      (s) => `
      <div class="stat-brick">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
        <div class="stat-sub">${s.sub}</div>
      </div>
    `
    )
    .join("");
}

function updateHeroSpotlight(index) {
  activeHeroIndex = index;
  const v = VIDEOS[index];
  heroPoster.src = v.posterSrc;
  heroPoster.alt = `${v.title} (${v.sampleTag}) Roblox animation preview`;
  heroGenreTag.textContent = v.genre.toUpperCase();
  heroDurationTag.textContent = v.duration;
  heroCaptionId.textContent = `SAMPLE ${v.index} • ${v.sampleTag}`;
  heroCaptionTitle.textContent = v.title;
  heroCaptionHook.textContent = v.hook;

  // Reset hover video source cleanly
  heroStage.classList.remove("is-previewing");
  heroPreviewVideo.pause();
  heroPreviewVideo.removeAttribute("src");
  heroPreviewVideo.load();

  heroSwitcher.querySelectorAll(".switcher-thumb").forEach((btn, idx) => {
    const isActive = idx === index;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function renderHeroSwitcher() {
  heroSwitcher.innerHTML = VIDEOS.map(
    (v, idx) => `
    <button
      type="button"
      class="switcher-thumb ${idx === 0 ? "active" : ""}"
      data-hero-idx="${idx}"
      aria-label="Preview ${v.title}"
      aria-pressed="${idx === 0}"
      title="${v.title} (${v.sampleTag})"
    >
      <img src="${v.posterSrc}" alt="" loading="lazy" />
      <span>${v.index}</span>
    </button>
  `
  ).join("");

  heroSwitcher.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-hero-idx]");
    if (!btn) return;
    updateHeroSpotlight(Number(btn.dataset.heroIdx));
  });

  heroStage.addEventListener("click", () => openModal(activeHeroIndex));
  heroStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal(activeHeroIndex);
    }
  });

  // Subtle muted preview on desktop hover
  heroStage.addEventListener("mouseenter", () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const v = VIDEOS[activeHeroIndex];
    if (!heroPreviewVideo.getAttribute("src")) {
      heroPreviewVideo.src = v.videoSrc;
    }
    heroPreviewVideo
      .play()
      .then(() => heroStage.classList.add("is-previewing"))
      .catch(() => {});
  });

  heroStage.addEventListener("mouseleave", () => {
    heroStage.classList.remove("is-previewing");
    heroPreviewVideo.pause();
  });
}

/* ============================================================
   5 VIDEO SAMPLES SHOWCASE + GENRE FILTERS
   ============================================================ */
function renderGenreFilters() {
  const genres = ["All", ...new Set(VIDEOS.map((v) => v.genre))];
  genreFiltersEl.innerHTML = genres
    .map((g) => {
      const count = g === "All" ? VIDEOS.length : VIDEOS.filter((v) => v.genre === g).length;
      return `
      <button
        type="button"
        class="filter-btn ${g === activeGenre ? "active" : ""}"
        data-genre="${g}"
        aria-pressed="${g === activeGenre}"
      >${g} (${count})</button>`;
    })
    .join("");
}

function renderVideos() {
  const filtered =
    activeGenre === "All" ? VIDEOS : VIDEOS.filter((v) => v.genre === activeGenre);

  videoGridEl.innerHTML = filtered
    .map((v) => {
      const globalIdx = VIDEOS.findIndex((item) => item.id === v.id);
      return `
      <article class="video-card" data-video-id="${v.id}">
        <div
          class="card-media"
          data-open-idx="${globalIdx}"
          role="button"
          tabindex="0"
          aria-label="Play ${v.title} (${v.sampleTag})"
        >
          <img src="${v.posterSrc}" alt="${v.title} — Roblox animated short thumbnail" loading="lazy" />
          <video muted loop playsinline preload="none" data-src="${v.videoSrc}"></video>
          <div class="card-media-scrim"></div>
          <div class="card-badges-top">
            <span class="genre-badge genre-${v.accent}">${v.genre}</span>
            <span class="pill-tag">${v.duration}</span>
          </div>
          <span class="card-play-fab" aria-hidden="true">
            ${ICON_PLAY}
          </span>
          <div class="card-media-bottom">
            <span class="sample-slug">${v.sampleTag}</span>
            <span class="pill-tag">9:16 HD</span>
          </div>
        </div>

        <div class="card-body">
          <div class="card-title-row">
            <h3 class="card-title">${v.title}</h3>
            <span class="card-index">#${v.index}</span>
          </div>
          <p class="card-hook">${v.hook}</p>
          <div class="card-tags">
            ${v.highlights
              .slice(0, 2)
              .map((h) => `<span class="micro-tag">${h}</span>`)
              .join("")}
          </div>
          <div class="card-footer">
            <button type="button" class="btn btn-play btn-sm" data-open-idx="${globalIdx}">
              ${ICON_PLAY} Watch Full Short
            </button>
          </div>
        </div>
      </article>
    `;
    })
    .join("");

  bindVideoCardHover();
}

function bindVideoCardHover() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover)").matches) return;

  videoGridEl.querySelectorAll(".card-media").forEach((media) => {
    const vid = media.querySelector("video");
    media.addEventListener("mouseenter", () => {
      if (!vid.src) {
        vid.src = vid.dataset.src;
      }
      vid
        .play()
        .then(() => media.classList.add("preview-playing"))
        .catch(() => {});
    });
    media.addEventListener("mouseleave", () => {
      media.classList.remove("preview-playing");
      vid.pause();
    });
  });
}

/* ============================================================
   PIPELINE, ABOUT, EXPERIENCE & SKILLS
   ============================================================ */
function renderPipeline() {
  pipelineGridEl.innerHTML = PIPELINE.map(
    (p) => `
    <article class="pipe-card">
      <div class="pipe-top">
        <span class="pipe-num">${p.step}</span>
        <span class="pipe-tag">${p.tag}</span>
      </div>
      <h3 class="pipe-title">${p.title}</h3>
      <p class="pipe-desc">${p.desc}</p>
    </article>
  `
  ).join("");
}

function renderAbout() {
  aboutBioEl.innerHTML = PROFILE.about.map((para) => `<p>${para}</p>`).join("");
  specialtiesEl.innerHTML = PROFILE.specialties
    .map((sp) => `<span class="specialty-chip">${sp}</span>`)
    .join("");
}

function renderExperience() {
  experienceListEl.innerHTML = EXPERIENCE.map(
    (exp) => `
    <article class="exp-card">
      <div class="exp-logo exp-logo-${exp.accent}" aria-hidden="true">${exp.badge}</div>
      <div>
        <div class="exp-top">
          <h3 class="exp-role">${exp.role}</h3>
          <span class="exp-period">${exp.period} • ${exp.duration}</span>
        </div>
        <div class="exp-company">${exp.company} • ${exp.type}</div>
        <div class="exp-desc">
          ${exp.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        </div>
        <div class="exp-tags">
          ${exp.tags.map((t) => `<span class="micro-tag">${t}</span>`).join("")}
        </div>
      </div>
    </article>
  `
  ).join("");
}

function renderSkillFilters() {
  const tiers = ["All", "Pro", "Intermediate", "Beginner"];
  skillFiltersEl.innerHTML = tiers
    .map((tier) => {
      const count =
        tier === "All" ? SKILLS.length : SKILLS.filter((s) => s.level === tier).length;
      return `
      <button
        type="button"
        class="filter-btn ${tier === activeSkillTier ? "active" : ""}"
        data-tier="${tier}"
        aria-pressed="${tier === activeSkillTier}"
      >${tier} (${count})</button>`;
    })
    .join("");
}

function renderSkills() {
  const list =
    activeSkillTier === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.level === activeSkillTier);

  skillsGridEl.innerHTML = list
    .map((s) => {
      const pips = Array.from({ length: 5 }, (_, idx) => {
        const filled = idx < s.blocks ? `filled tier-${s.level}` : "";
        return `<span class="brick-pip ${filled}"></span>`;
      }).join("");

      return `
      <article class="skill-card" data-tier="${s.level}">
        <div class="skill-top">
          <h3 class="skill-name">${s.name}</h3>
          <span class="tier-pill tier-${s.level}">${s.level}</span>
        </div>
        <div class="skill-bottom">
          <span class="skill-cat">${s.category}</span>
          <div class="brick-meter" aria-label="Proficiency ${s.level}">${pips}</div>
        </div>
      </article>
    `;
    })
    .join("");
}

/* ============================================================
   THEATER MODAL PLAYER
   ============================================================ */
function loadModalVideo(index) {
  currentModalIndex = (index + VIDEOS.length) % VIDEOS.length;
  const v = VIDEOS[currentModalIndex];

  modalGenre.className = `genre-badge genre-${v.accent}`;
  modalGenre.textContent = v.genre;
  modalSlug.textContent = v.sampleTag;
  modalTitle.textContent = v.title;
  modalDuration.textContent = v.duration;
  modalResolution.textContent = v.resolution;
  modalSynopsis.textContent = v.synopsis;
  modalTwist.innerHTML = `<strong>Story Loophole / Highlight:</strong> ${v.twistNote}`;
  modalHighlights.innerHTML = v.highlights.map((h) => `<li>${h}</li>`).join("");

  modalPlaylist.innerHTML = VIDEOS.map(
    (item, idx) => `
    <button
      type="button"
      class="playlist-pill ${idx === currentModalIndex ? "active" : ""}"
      data-modal-idx="${idx}"
    >${item.index}. ${item.sampleTag}</button>
  `
  ).join("");

  modalVideo.pause();
  modalVideo.poster = v.posterSrc;
  modalVideo.src = v.videoSrc;
  modalVideo.load();
  modalVideo.play().catch(() => {});
}

function openModal(index = 0) {
  loadModalVideo(index);
  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalCloseBtn.focus();
}

function closeModal() {
  modalVideo.pause();
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

/* ============================================================
   EVENT WIRING
   ============================================================ */
function wireEvents() {
  genreFiltersEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-genre]");
    if (!btn) return;
    activeGenre = btn.dataset.genre;
    renderGenreFilters();
    renderVideos();
  });

  skillFiltersEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tier]");
    if (!btn) return;
    activeSkillTier = btn.dataset.tier;
    renderSkillFilters();
    renderSkills();
  });

  videoGridEl.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-idx]");
    if (!trigger) return;
    openModal(Number(trigger.dataset.openIdx));
  });

  videoGridEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const trigger = e.target.closest("[data-open-idx]");
    if (!trigger) return;
    e.preventDefault();
    openModal(Number(trigger.dataset.openIdx));
  });

  // Hero & Nav Play Reel buttons
  document.querySelectorAll("[data-play-reel]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(activeHeroIndex));
  });

  // Modal controls
  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  modalPrevBtn.addEventListener("click", () => loadModalVideo(currentModalIndex - 1));
  modalNextBtn.addEventListener("click", () => loadModalVideo(currentModalIndex + 1));
  modalPlaylist.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-modal-idx]");
    if (!btn) return;
    loadModalVideo(Number(btn.dataset.modalIdx));
  });

  document.addEventListener("keydown", (e) => {
    if (!modalBackdrop.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") loadModalVideo(currentModalIndex - 1);
    if (e.key === "ArrowRight") loadModalVideo(currentModalIndex + 1);
  });

  // Copy email buttons
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        showToast(`Copied ${PROFILE.email}`);
      } catch {
        showToast(`Email: ${PROFILE.email}`);
      }
    });
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Inject spark icon on CTA badge if present
  const ctaBadge = document.getElementById("ctaSparkIcon");
  if (ctaBadge) ctaBadge.innerHTML = ICON_SPARK;
}

function init() {
  renderHeroStats();
  renderHeroSwitcher();
  updateHeroSpotlight(0);
  renderGenreFilters();
  renderVideos();
  renderPipeline();
  renderAbout();
  renderExperience();
  renderSkillFilters();
  renderSkills();
  wireEvents();
}

init();
