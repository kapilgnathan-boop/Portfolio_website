const hero = document.querySelector(".hero");
const supportsMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const heroCharacter = document.querySelector(".hero-character");
const brandSession = document.querySelector(".brand-session");
const brandImage = document.querySelector(".brand-session__image");

if (brandSession && brandImage) {
  const brandSets = [1, 2, 3, 4];
  let brandSetIndex = 0;
  let brandMode = "bw";

  const brandSetPath = (index, mode) => {
    const setNumber = String(brandSets[index]).padStart(2, "0");
    return `assets/brandsets/${mode}/brandset_${mode}_${setNumber}.png`;
  };

  [...brandSets].forEach((setNumber) => {
    ["bw", "clr"].forEach((mode) => {
      const setName = String(setNumber).padStart(2, "0");
      const preload = new Image();
      preload.src = `assets/brandsets/${mode}/brandset_${mode}_${setName}.png`;
    });
  });

  const updateBrandSet = (animate = true) => {
    const nextSource = brandSetPath(brandSetIndex, brandMode);

    if (!animate || reducedMotionPreference.matches) {
      brandImage.src = nextSource;
      brandImage.dataset.set = String(brandSets[brandSetIndex]);
      return;
    }

    brandImage.classList.add("is-glitching");

    window.setTimeout(() => {
      brandImage.src = nextSource;
      brandImage.dataset.set = String(brandSets[brandSetIndex]);
      brandImage.classList.remove("is-glitching");
    }, 140);
  };

  brandSession.addEventListener("characterhoverchange", (event) => {
    brandMode = event.detail.hovered ? "clr" : "bw";
    updateBrandSet(false);
  });

  window.setInterval(() => {
    brandSetIndex = (brandSetIndex + 1) % brandSets.length;
    updateBrandSet(true);
  }, 3000);

  const alignBrandSession = () => {
    if (window.innerWidth <= 760) {
      brandSession.style.removeProperty("left");
      brandSession.style.removeProperty("bottom");
      return;
    }

    const heroRect = hero?.getBoundingClientRect();
    const titleRect = document.querySelector(".hero-copy__bold")?.getBoundingClientRect();
    const socialRect = document.querySelector(".social-links")?.getBoundingClientRect();

    if (!heroRect || !titleRect || !socialRect) return;

    brandSession.style.left = `${Math.max(24, titleRect.left - heroRect.left)}px`;
    brandSession.style.bottom = `${Math.max(0, heroRect.bottom - socialRect.bottom)}px`;
  };

  window.addEventListener("resize", alignBrandSession);
  window.requestAnimationFrame(() => {
    alignBrandSession();
    window.setTimeout(alignBrandSession, 500);
  });
}

if (heroCharacter && supportsMouse) {
  const defaultCharacterSrc = heroCharacter.src;
  const hoverCharacterSrc = heroCharacter.dataset.hoverSrc;
  const preloadedCharacter = new Image();

  preloadedCharacter.src = hoverCharacterSrc;

  heroCharacter.addEventListener("pointerenter", () => {
    heroCharacter.src = hoverCharacterSrc;
    hero?.classList.add("is-character-hovered");
    brandSession?.dispatchEvent(new CustomEvent("characterhoverchange", {
      detail: { hovered: true },
    }));
  });

  heroCharacter.addEventListener("pointerleave", () => {
    heroCharacter.src = defaultCharacterSrc;
    hero?.classList.remove("is-character-hovered");
    brandSession?.dispatchEvent(new CustomEvent("characterhoverchange", {
      detail: { hovered: false },
    }));
  });
}

if (hero && supportsMouse) {
  let animationFrame = 0;
  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;

  const animate = () => {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    const motionScale = reducedMotionPreference.matches ? 0.35 : 1;

    hero.style.setProperty("--character-x", `${currentX * 18 * motionScale}px`);
    hero.style.setProperty("--character-y", `${currentY * 12 * motionScale}px`);
    hero.style.setProperty("--character-rotate-x", `${currentY * -3.2 * motionScale}deg`);
    hero.style.setProperty("--character-rotate-y", `${currentX * 4.2 * motionScale}deg`);
    hero.style.setProperty("--title-thin-x", `${currentX * -7 * motionScale}px`);
    hero.style.setProperty("--title-thin-y", `${currentY * -4 * motionScale}px`);
    hero.style.setProperty("--title-bold-x", `${currentX * -14 * motionScale}px`);
    hero.style.setProperty("--title-bold-y", `${currentY * -8 * motionScale}px`);

    if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
      animationFrame = window.requestAnimationFrame(animate);
    } else {
      animationFrame = 0;
    }
  };

  const moveTo = (x, y) => {
    targetX = x;
    targetY = y;

    if (!animationFrame) {
      animationFrame = window.requestAnimationFrame(animate);
    }
  };

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    const bounds = hero.getBoundingClientRect();
    moveTo(
      ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    );
  });

  hero.addEventListener("pointerleave", () => moveTo(0, 0));
}

const projects = [
  {
    title: "Windows",
    category: "Product Experience",
    year: "2025 — 26",
    color: "#80b7d1",
    visual: "windows",
    tags: ["Product design", "Windows", "Exploration"],
  },
  {
    title: "Family",
    category: "Design Language",
    year: "2026",
    color: "#ecbd8e",
    visual: "family",
    tags: ["Design language", "Identity", "Systems"],
  },
  {
    title: "In motion",
    category: "Motion Design",
    year: "2025 — 26",
    color: "#b3b9fd",
    visual: "motion",
    tags: ["Motion", "Experiments", "Animation"],
  },
  {
    title: "The Cure",
    category: "Stop-motion Film",
    year: "Film / Craft",
    color: "#aebd9b",
    visual: "cure",
    tags: ["Stop-motion", "Film", "Craft"],
  },
  {
    title: "Domino’s",
    category: "Commerce UX",
    year: "Case Study",
    color: "#e66952",
    visual: "dominos",
    tags: ["Commerce", "Product design", "UX"],
  },
  {
    title: "Playground",
    category: "Creative Coding",
    year: "Ongoing",
    color: "#405e48",
    visual: "playground",
    tags: ["Creative coding", "Experiments", "Interaction"],
  },
  {
    title: "Letterforms",
    category: "Art & Workshops",
    year: "Ongoing",
    color: "#ad95a4",
    visual: "letterforms",
    tags: ["Typography", "Workshops", "Art"],
  },
];

const artworkMarkup = {
  windows: '<div class="windows-mark"><span></span><span></span><span></span><span></span></div>',
  family: '<div class="family-figures"><span></span><span></span><span></span></div>',
  motion: '<div class="motion-orb"></div>',
  cure: '<div class="cure-mark"></div>',
  dominos: '<div class="phone-mark"></div>',
  playground: '<div class="playground-rings"><span></span></div>',
  letterforms: '<div class="letterforms-mark">Ag</div>',
};

const workProjectGrid = document.querySelector("#work-project-grid");

if (workProjectGrid) {
  workProjectGrid.innerHTML = projects.map((project) => `
    <a class="work-project-card" href="project.html?project=${encodeURIComponent(project.visual)}" aria-label="View ${project.title}, ${project.category}">
      <span class="work-project-card__art" style="--card-color: ${project.color}">
        <span class="visual visual--${project.visual}" aria-hidden="true">${artworkMarkup[project.visual]}</span>
      </span>
      <span class="work-project-card__meta">
        <span class="work-project-card__category">${project.category.toUpperCase()}</span>
        <span class="work-project-card__year">${project.year}</span>
        <span class="work-project-card__title">${project.title}</span>
        <span class="work-project-card__action">VIEW PROJECT <span aria-hidden="true">↗</span></span>
      </span>
    </a>
  `).join("");
}

const projectDeck = document.querySelector("#project-deck");
const projectCounter = document.querySelector(".project-count");
const workSection = document.querySelector("#work");

if (projectDeck && projectCounter) {
  const projectCards = projects.map((project, index) => {
    const card = document.createElement("button");
    card.className = "project-card";
    card.type = "button";
    card.dataset.projectIndex = String(index);
    card.style.setProperty("--card-color", project.color);
    card.innerHTML = `
      <span class="project-card__art visual--${project.visual}" aria-hidden="true">${artworkMarkup[project.visual]}</span>
      <span class="project-card__meta">
        <span class="project-card__category">${project.category.toUpperCase()}</span>
        <span class="project-card__title">${project.title}</span>
        <span class="project-card__year">${project.year}</span>
      </span>
    `;
    projectDeck.append(card);
    return card;
  });

  let currentProject = 0;
  let dragState = null;
  let suppressClickUntil = 0;

  const updateProjectDeck = () => {
    const projectCount = projects.length;
    const move = window.innerWidth < 720 ? 49 : 41;

    projectCards.forEach((card, index) => {
      let distance = index - currentProject;
      if (distance > projectCount / 2) distance -= projectCount;
      if (distance < -projectCount / 2) distance += projectCount;

      const absoluteDistance = Math.abs(distance);
      const visible = absoluteDistance <= 2;
      const offset = `calc(-50% + ${distance * move}% + var(--drag-x, 0px))`;
      const rotation = distance * (absoluteDistance > 1 ? 7 : 5);
      const scale = Math.max(0.68, 1 - absoluteDistance * 0.1);

      card.style.zIndex = String(20 - absoluteDistance);
      card.style.opacity = visible ? "1" : "0";
      card.style.pointerEvents = visible ? "auto" : "none";
      card.style.filter = absoluteDistance === 0 ? "none" : "saturate(0.78)";
      card.style.transform = `translate(${offset}, -50%) rotate(${rotation}deg) scale(${scale})`;
      card.tabIndex = visible ? 0 : -1;
      card.setAttribute("aria-hidden", String(!visible));
      card.setAttribute("aria-current", absoluteDistance === 0 ? "true" : "false");
      card.setAttribute(
        "aria-label",
        `${projects[index].title}, ${projects[index].category}, ${projects[index].year}. View project details.`,
      );
      card.classList.toggle("is-current", absoluteDistance === 0);
    });

    projectCounter.innerHTML = `${String(currentProject + 1).padStart(2, "0")} <span>/ ${String(projectCount).padStart(2, "0")}</span>`;
  };

  const setCurrentProject = (delta) => {
    currentProject = (currentProject + delta + projects.length) % projects.length;
    updateProjectDeck();
  };

  projectCards.forEach((card, index) => {
    card.addEventListener("click", () => {
      if (performance.now() < suppressClickUntil) return;
      window.location.href = `project.html?project=${encodeURIComponent(projects[index].visual)}`;
    });
  });

  document.querySelectorAll("[data-project-step]").forEach((button) => {
    button.addEventListener("click", () => setCurrentProject(Number(button.dataset.projectStep)));
  });

  document.querySelector("[data-project-open]")?.addEventListener("click", () => {
    window.location.href = `project.html?project=${encodeURIComponent(projects[currentProject].visual)}`;
  });

  projectDeck.addEventListener("pointerdown", (event) => {
    const card = event.target.closest(".project-card");
    if (event.button !== 0 || !card) return;
    dragState = { pointerId: event.pointerId, startX: event.clientX, deltaX: 0, moved: false };
    card.setPointerCapture(event.pointerId);
  });

  projectDeck.addEventListener("pointermove", (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    dragState.deltaX = event.clientX - dragState.startX;
    if (Math.abs(dragState.deltaX) > 12) {
      dragState.moved = true;
      projectDeck.classList.add("is-dragging");
      projectDeck.style.setProperty("--drag-x", `${dragState.deltaX}px`);
    }
  });

  const finishDrag = (event) => {
    if (!dragState || (event && dragState.pointerId !== event.pointerId)) return;
    const { deltaX, moved } = dragState;
    dragState = null;

    if (moved) {
      suppressClickUntil = performance.now() + 450;
      projectDeck.classList.remove("is-dragging");
      projectDeck.style.removeProperty("--drag-x");
      if (Math.abs(deltaX) > 45) setCurrentProject(deltaX < 0 ? 1 : -1);
    }
  };

  projectDeck.addEventListener("pointerup", finishDrag);
  projectDeck.addEventListener("pointercancel", finishDrag);

  document.addEventListener("keydown", (event) => {
    if (!workSection?.contains(document.activeElement)) return;
    if (event.target instanceof HTMLElement && event.target.isContentEditable) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setCurrentProject(-1);
      if (projectDeck.contains(document.activeElement)) projectCards[currentProject].focus({ preventScroll: true });
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setCurrentProject(1);
      if (projectDeck.contains(document.activeElement)) projectCards[currentProject].focus({ preventScroll: true });
    }
  });

  window.addEventListener("resize", updateProjectDeck);
  updateProjectDeck();
}

const projectPage = document.querySelector("#project-page");

if (projectPage) {
  const requestedProject = new URLSearchParams(window.location.search).get("project");
  const projectIndex = projects.findIndex((project) => project.visual === requestedProject);
  const currentProjectIndex = projectIndex < 0 ? 0 : projectIndex;
  const project = projects[currentProjectIndex];
  const nextProject = projects[(currentProjectIndex + 1) % projects.length];
  const title = projectPage.querySelector("[data-project-title]");
  const category = projectPage.querySelector("[data-project-category]");
  const year = projectPage.querySelector("[data-project-year]");
  const intro = projectPage.querySelector("[data-project-intro]");
  const artwork = projectPage.querySelector("[data-project-artwork]");

  document.title = `${project.title} | Kapil Gopinathan`;
  title.textContent = project.title;
  category.textContent = project.category;
  year.textContent = project.year;
  intro.textContent = `A sample ${project.category.toLowerCase()} project page. Replace this introduction with approved project details before publication.`;
  artwork.className = `project-detail-artwork visual--${project.visual}`;
  artwork.style.setProperty("--card-color", project.color);
  artwork.innerHTML = `<span class="visual visual--${project.visual}" aria-hidden="true">${artworkMarkup[project.visual]}</span>`;
}