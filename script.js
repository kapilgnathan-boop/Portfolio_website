const hero = document.querySelector(".hero");
const heroCharacter = document.querySelector(".hero-character");
const heroCopy = document.querySelector(".hero-copy");
const cursorModeBubble = document.querySelector(".cursor-mode-bubble");
const supportsMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const brandSession = document.querySelector(".brand-session");
const brandImage = document.querySelector(".brand-session__image");

if (hero && brandSession) {
  const alignBrandSession = () => {
    if (window.innerWidth <= 760) {
      brandSession.style.removeProperty("bottom");
      return;
    }

    const heroRect = hero.getBoundingClientRect();
    const socialRect = document.querySelector(".social-links")?.getBoundingClientRect();
    if (!socialRect) return;

    brandSession.style.bottom = `${Math.max(0, heroRect.bottom - socialRect.bottom)}px`;
  };

  window.addEventListener("resize", alignBrandSession);
  window.requestAnimationFrame(alignBrandSession);
}

if (brandSession && brandImage) {
  const brandSets = [1, 2, 3, 4];
  let brandSetIndex = 0;
  let brandMode = "bw";

  const brandSetPath = (index, mode) => {
    const setNumber = String(brandSets[index]).padStart(2, "0");
    return `assets/brandsets/${mode}/brandset_${mode}_${setNumber}.png`;
  };

  brandSets.forEach((setNumber) => {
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
}

const frameCount = 40;
const framePath = (direction, index) => {
  if (direction === "left-turn") {
    if (index === 30) return "assets/character/left-turn/L_00029 2.png";
    if (index >= 31) {
      const frameNumber = String(index).padStart(5, "0");
      return `assets/character/left-turn/L_${frameNumber} 1.png`;
    }
    const frameNumber = String(index).padStart(5, "0");
    return `assets/character/left-turn/L_${frameNumber} 1.png`;
  }

  if (index <= 2) {
    const variant = index + 1;
    return `assets/character/right-turn/R_00001 ${variant}.png`;
  }
  if (index >= 3 && index <= 32) {
    const frameNumber = String(index).padStart(5, "0");
    return `assets/character/right-turn/R_000${String(index).padStart(2, "0")} 1.png`;
  }
  if (index === 33) return "assets/character/right-turn/R_00033 1.png";
  if (index === 34) return "assets/character/right-turn/R_00035 1.png";
  if (index === 35) return "assets/character/right-turn/R_00035 2.png";

  const frameNumber = String(index).padStart(5, "0");
  return `assets/character/right-turn/R_${frameNumber} 1.png`;
};

const factualLeftVariants = [
  2, 4, 2, 4, 5, 2, 2, 2, 4, 2,
  5, 2, 2, 4, 2, 5, 2, 2, 4, 2,
  5, 2, 2, 4, 5, 2, 2, 4, 2, 6,
  1, 2, 2, 2, 2, 2, 2, 2, 2, 2,
];
const factualLeftFrames = factualLeftVariants.map((variant, index) => {
  const frameNumber = String(index).padStart(5, "0");
  return `assets/Factual Character/ed L/L_${frameNumber} ${variant}.png`;
});
const factualRightSourceFrames = [
  [1, 2], [3, 2], [4, 2], [8, 2], [10, 2], [13, 2], [15, 2], [18, 2],
  [20, 2], [23, 2], [24, 2], [27, 2], [29, 3], [33, 3], [34, 3], [37, 3], [39, 3],
].map(([index, variant]) => {
  const frameNumber = String(index).padStart(5, "0");
  return {
    index,
    source: `assets/Factual Character/ed R/L_${frameNumber} ${variant}.png`,
  };
});
const factualRightFrames = Array.from({ length: frameCount }, (_, index) => {
  const nearestFrame = factualRightSourceFrames.reduce((nearest, candidate) => (
    Math.abs(candidate.index - index) < Math.abs(nearest.index - index) ? candidate : nearest
 ));
  return nearestFrame.source;
});

const characterSets = {
  factual: {
    neutral: "assets/Factual Character/neutral_eid.png",
    frames: {
      left: factualLeftFrames,
      right: factualRightFrames,
    },
  },
  creative: {
    neutral: "assets/character/neutral.png?v=20261125",
    frames: {
      left: Array.from({ length: frameCount }, (_, index) => framePath("left-turn", index)),
      right: Array.from({ length: frameCount }, (_, index) => framePath("right-turn", index)),
    },
  },
};

let lastSource = heroCharacter?.getAttribute("src") ?? null;
const showFrame = (source) => {
  if (!heroCharacter || source === lastSource) return;
  heroCharacter.src = source;
  heroCharacter.dataset.character = source.startsWith("assets/Factual Character/") ? "factual" : "creative";
  lastSource = source;
};

const modeControl = document.querySelector(".mode-control");
const modeButtons = modeControl ? Array.from(modeControl.querySelectorAll("[data-mode-option]")) : [];
const modeIcon = modeControl?.querySelector(".brain-option img");
const modeIndicator = modeControl?.querySelector(".mode-indicator");
const modeAssets = {
  factual: { icon: "assets/ui/brain-factual.svg", indicator: "assets/ui/indicator-factual.svg" },
  neutral: { icon: "assets/ui/brain-neutral.svg", indicator: "assets/ui/indicator-neutral.svg" },
  creative: { icon: "assets/ui/brain-creative.svg", indicator: "assets/ui/indicator-creative.svg" },
};

const selectMode = (mode) => {
  const assets = modeAssets[mode];
  if (!modeControl || !assets || !modeIcon || !modeIndicator) return;

  if (cursorModeBubble) cursorModeBubble.hidden = true;
  document.documentElement.dataset.mode = mode;
  modeControl.dataset.mode = mode;
  modeControl.dataset.indicatorMode = mode;
  modeIcon.src = assets.icon;
  modeIndicator.src = assets.indicator;
  showFrame(mode === "neutral" ? characterSets.factual.neutral : characterSets[mode].neutral);
  modeButtons.forEach((button) => {
    const isSelected = button.dataset.modeOption === mode;
    button.setAttribute("aria-checked", String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;
  });

  brandSession?.dispatchEvent(new CustomEvent("characterhoverchange", {
    detail: { hovered: mode !== "neutral" },
  }));
};

modeButtons.forEach((button) => {
  button.addEventListener("click", () => selectMode(button.dataset.modeOption));
  button.addEventListener("keydown", (event) => {
    const currentIndex = modeButtons.indexOf(button);
    let nextIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % modeButtons.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + modeButtons.length) % modeButtons.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = modeButtons.length - 1;
    else return;

    event.preventDefault();
    const nextButton = modeButtons[nextIndex];
    selectMode(nextButton.dataset.modeOption);
    nextButton.focus();
  });
});

Object.values(characterSets)
  .flatMap(({ neutral, frames }) => [neutral, ...Object.values(frames).flat()])
  .forEach((source) => {
    const image = new Image();
    image.src = source;
  });

if (hero && heroCharacter && supportsMouse) {
  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    const bounds = hero.getBoundingClientRect();
    const horizontalPosition = (event.clientX - bounds.left) / bounds.width;
    const selectedMode = modeControl?.dataset.mode ?? "neutral";
    const selectedCharacter = selectedMode === "neutral" ? characterSets.factual : characterSets[selectedMode];

    if (horizontalPosition === 0.5) {
      showFrame(selectedCharacter.neutral);
      return;
    }

    const direction = horizontalPosition < 0.5 ? "left" : "right";
    const activeCharacter = selectedMode === "neutral"
      ? characterSets[direction === "left" ? "factual" : "creative"]
      : selectedCharacter;
    const distanceFromCenter = Math.min(1, Math.abs(horizontalPosition - 0.5) * 2);
    const frameIndex = Math.round(distanceFromCenter * (frameCount - 1));
    showFrame(frameIndex === 0 ? activeCharacter.neutral : activeCharacter.frames[direction][frameIndex]);
  });

  hero.addEventListener("pointerleave", () => {
    const selectedMode = modeControl?.dataset.mode ?? "neutral";
    showFrame(selectedMode === "neutral" ? characterSets.factual.neutral : characterSets[selectedMode].neutral);
  });

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    const bounds = hero.getBoundingClientRect();
    const horizontalOffset = (event.clientX - bounds.left) / bounds.width - 0.5;
    const verticalOffset = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroCharacter.style.translate = `${horizontalOffset * 28}px ${verticalOffset * 20}px`;
    if (heroCopy) heroCopy.style.translate = `${horizontalOffset * -12}px ${verticalOffset * -8}px`;
  });

  hero.addEventListener("pointerleave", () => {
    heroCharacter.style.translate = "0px 0px";
    if (heroCopy) heroCopy.style.translate = "0px 0px";
  });
}

if (hero && cursorModeBubble && supportsMouse && !reducedMotionPreference.matches) {
  const bubbleText = cursorModeBubble.querySelector("span");

  hero.addEventListener("pointermove", (event) => {
    const isHoveringHeroUtility = event.target instanceof Element
      && event.target.closest(".brand-session, .social-links");
    if (
      event.pointerType !== "mouse"
      || modeControl?.dataset.mode !== "neutral"
      || !bubbleText
      || isHoveringHeroUtility
    ) {
      cursorModeBubble.hidden = true;
      return;
    }

    const side = event.clientX < window.innerWidth / 2 ? "left" : "right";
    cursorModeBubble.dataset.direction = side;
    bubbleText.textContent = side === "left" ? "Click for factual mode" : "Click for creative mode";
    cursorModeBubble.hidden = false;

    const bubbleBounds = cursorModeBubble.getBoundingClientRect();
    const cursorGap = 40;
    const rightPosition = event.clientX + cursorGap;
    const left = rightPosition + bubbleBounds.width <= window.innerWidth - 12
      ? rightPosition
      : event.clientX - bubbleBounds.width - cursorGap;
    const top = event.clientY + 16 - bubbleBounds.height / 2;
    cursorModeBubble.style.left = `${Math.max(12, Math.min(left, window.innerWidth - bubbleBounds.width - 12))}px`;
    cursorModeBubble.style.top = `${Math.max(12, Math.min(top, window.innerHeight - bubbleBounds.height - 12))}px`;
  });

  hero.addEventListener("pointerleave", () => {
    cursorModeBubble.hidden = true;
  });

  hero.addEventListener("click", (event) => {
    if (modeControl?.dataset.mode !== "neutral" || event.detail === 0) return;
    if (event.target instanceof Element && event.target.closest("a, button, input, select, textarea, [role='button']")) return;

    selectMode(event.clientX < window.innerWidth / 2 ? "factual" : "creative");
  });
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