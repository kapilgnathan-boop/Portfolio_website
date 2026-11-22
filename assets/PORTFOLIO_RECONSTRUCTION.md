# Kapil Gopinathan — Interactive Portfolio Reconstruction Guide

> **Purpose:** Reconstruct the existing gallery-style portfolio prototype in VS Code, faithfully preserving its appearance and behavior, then evolve it into a maintainable, production-ready portfolio.
>
> **Reference:** https://miraculous-suggestions-164203.framer.app/  
> **Existing local prototype:** `portfolio-prototype/index.html` (included separately with the original prototype ZIP).  
> **Important:** This document describes the **actual HTML/CSS/JavaScript prototype** created for this portfolio, not a pixel-perfect reverse engineering of the external Framer website.

## 1. Quick start — run the *exact* prototype

1. Download and extract `portfolio-prototype.zip` from this conversation.
2. Open the extracted `portfolio-prototype` folder in **Visual Studio Code** (`File → Open Folder`).
3. Open `index.html`. To preview, use the VS Code **Live Server** extension (`Open with Live Server`) or run:

   ```bash
   python3 -m http.server 5500
   ```

4. Navigate to `http://localhost:5500` in your browser.
5. The entire first version lives in one `index.html`; there is no build step or package installation.

**Recommended workflow:** First validate the existing prototype. Then use the reconstruction plan below to refactor it without changing its visuals or interactions.

## 2. The design brief

Build a distinctive portfolio for **Kapil Gopinathan**, a multidisciplinary product/UX designer working across interface design, motion, stop-motion filmmaking, creative coding and mentorship.

**Look and feel:** restrained editorial gallery; warm off-white canvas; large dark typography; tactile, overlapping project cards; elegant animation; nearly monochrome UI with vivid artwork inside cards. Avoid generic agency templates, excessive gradients in the page chrome, and heavy shadows on navigation elements.

**Visual hierarchy:** fixed minimal header → hero intro → large horizontal overlapping card deck → oversized “Selected work.” title and carousel controls → thin scrolling statement strip → editorial About section → high-contrast dark contact footer.

**Tone:** confident, curious and handcrafted. Make the work itself the focal point.

## 3. Exact design tokens from the prototype

| Token | Value | Use |
|---|---|---|
| `--paper` | `#e9e7e1` | Main warm-grey background |
| `--ink` | `#242622` | Main text / dark footer |
| `--muted` | `#72736d` | Secondary copy |
| `--line` | `#c6c5bd` | Dividers |
| `--accent` | `#d4ff5b` | Hover highlights |
| `--ease` | `cubic-bezier(.22,1,.36,1)` | Soft spring-like easing |
| Font | `Manrope` (Google Fonts) | Body, hero, headings |
| Label font | `DM Mono` (Google Fonts) | Navigation, metadata, labels |

- Base body has no margin and hides horizontal overflow.
- Labels use uppercase DM Mono, approximately **11px**, and `letter-spacing: .075em`.
- Main page gutters are **3.4vw** desktop and **5vw** mobile.
- Navigation controls use a thin border, pill shape and a translucent warm background with blur.
- Project cards are almost square-cornered (`border-radius: 5px`) rather than heavily rounded.
- Include `prefers-reduced-motion` support; remove significant animation when requested.

## 4. Page layout and components

### A. Fixed header

- Top-left: `KG` logotype, with the small secondary line `DESIGN / MOTION / FILM`.
- Top-right: `ABOUT` button and `CONTACT ↗` mail link.
- Transparent fixed header over the entire first viewport; padding `23px 3.4vw` desktop, `20px 5vw` mobile.
- `ABOUT` smoothly scrolls to the About section; `CONTACT` launches an email composer.
- **Before publishing:** replace `hello@example.com` with the actual contact address.

### B. Full-screen gallery hero

- Hero takes at least `100svh` with vertical content centered.
- Above the deck, show:
  - `Hi, I'm Kapil.`
  - `I design experiences, make things move, and tell stories through products, pixels and puppets.`
  - A dynamic count such as `01 / 07` aligned on the right.
- The deck occupies `min(58vh, 540px)` with `min-height: 360px` on desktop; `52vh` and `min-height: 340px` on mobile.
- Cards are positioned **absolutely at the deck center** and appear as a layered, horizontally fanned stack.
- Each card includes artwork, a small project category, project title and year/identifier over a subtle bottom gradient.
- Below: oversized `Selected work.` heading, metadata `2020 — 2026 / PRODUCT + EXPERIMENTS`, previous/next/open buttons, and a `DRAG / SWIPE / ARROWS` hint.

### C. Text marquee

- Thin horizontal dividers above and below.
- Infinite, leftward loop with repeated phrase:
  `DESIGN IS A STORY IN MOTION ✳ PRODUCT THINKING ✳ HUMAN EXPERIENCES ✳ FRAME BY FRAME ✳`
- Keep the text compact and steady, and stop the animation under reduced-motion preference.

### D. About section

- Desktop: two columns in a roughly **1:2** proportion.
- Eyebrow: `01 / A LITTLE ABOUT ME`.
- Large four-line headline:

  ```text
  Curious by
  design.
  Restless by
  nature.
  ```

- Two paragraphs explaining the intersection of digital product design, storytelling, motion, prototyping and teaching.
- Bordered skills pills: `Product & UX`, `Motion Design`, `Stop-motion`, `Creative Coding`, `Mentoring`.
- Collapse to a single column on mobile (breakpoint: 720px).

### E. Footer / contact area

- Full-width dark section (`#242622`), warm-white text.
- Eyebrow: `HAVE SOMETHING INTERESTING IN MIND?`
- Large headline: `Let's make it move. ↗`
- Small copyright line with the current year; site link `kapilgopinathan.com`.

### F. Project-detail overlay

- Full-window light-colored panel (`#eeede7`) with scroll support.
- Top row includes `KG / SELECTED WORK` and a dark rounded `CLOSE ✕` button.
- Two-column layout: project label, large heading, description, tags on left; artwork panel on right.
- Opening the overlay locks background scroll and moves keyboard focus to Close.
- Closing restores scroll and returns focus to the previously focused control.
- Escape closes the overlay. On mobile the layout stacks vertically.
- The initial overlay is **a preview, not a finished case study**; add genuine project narratives and imagery before publishing.

## 5. Initial project content model

Use a data array as the single source of truth for the gallery, selected index and detail overlay. Retain this order and these initial theme colors:

| # | Project | Category | Label | Card background | Visual placeholder |
|---|---|---|---|---|---|
| 1 | Windows | Product Experience | 2025 — 26 | `#80b7d1` | Four blue window panes |
| 2 | Family | Design Language | 2026 | `#ecbd8e` | Three abstract family figures |
| 3 | In motion | Motion Design | 2025 — 26 | `#b3b9fd` | Iridescent orb |
| 4 | The Cure | Stop-motion Film | Film / Craft | `#aebd9b` | Clay-like ✹ mark |
| 5 | Domino’s | Commerce UX | Case Study | `#e66952` | Angled smartphone |
| 6 | Playground | Creative Coding | Ongoing | `#405e48` | Graphic green rings |
| 7 | Letterforms | Art & Workshops | Ongoing | `#ad95a4` | Oversized `Ag` lettering |

These shapes are placeholders built with HTML/CSS. Replace them with project-approved images, videos, Lottie animations or interactive experiments. Do **not** claim prototype descriptions are complete or validated case studies. Do not publish employer-sensitive work without permission.

A recommended model:

```js
const projects = [
  {
    slug: 'windows',
    title: 'Windows',
    category: 'PRODUCT EXPERIENCE',
    year: '2025 — 26',
    bg: '#80b7d1',
    visual: 'windows',
    description: 'Exploring more personal and expressive computing experiences.',
    tags: ['Product design', 'Windows', 'Exploration'],
    cover: null, // e.g. '/assets/windows-cover.webp'
    caseStudy: null, // optional future route or case-study data
  },
  // Add the other six projects from the table.
];
```

## 6. Gallery interaction specification — most important

### Circular navigation

- Store `current` as an integer initially `0`.
- Next and previous loop through all projects using modulo arithmetic:

  ```js
  current = (current + delta + projects.length) % projects.length;
  ```

- Show count with two-digit padding: `01 / 07`, `02 / 07`, etc.
- Clicking the **center card** opens its details. Clicking an adjacent visible card selects it.
- The `↗` button opens the selected project.
- Left / Right keyboard arrows navigate the gallery when the detail overlay is closed.

### Fanned card positions

For every card at array index `i`, calculate its shortest circular distance `d` to `current`:

```js
let d = i - current;
const n = projects.length;
if (d > n / 2) d -= n;
if (d < -n / 2) d += n;
const a = Math.abs(d);
const move = window.innerWidth < 720 ? 49 : 41;

const transform = `translate(calc(-50% + ${d * move}%), -50%) rotate(${d * (a > 1 ? 7 : 5)}deg) scale(${Math.max(.68, 1 - a * .10)})`;
const zIndex = 20 - a;
const opacity = a > 3 ? 0 : 1;
```

- Project element starts at `top: 50%; left: 50%`.
- Base card size is `clamp(235px,26vw,440px)` wide and `clamp(310px,39vw,530px)` high, with `max-height:90%`.
- Mobile card dimensions become `67vw × 340px`.
- Use a `0.7s` transition on transform, opacity and filter with `--ease`.
- Non-central cards are slightly less saturated.
- Hide cards that fall more than two positions from the center from pointer interactions, and remove them from keyboard tab order when hidden.

### Drag/swipe behavior

- Listen for Pointer Events on the deck (`pointerdown`, `pointermove`, `pointerup`, `pointercancel`).
- Remember the initial pointer X coordinate.
- Crossing **12px** establishes a gesture rather than a click.
- Releasing beyond **45px** triggers exactly one previous/next navigation; dragging left means Next.
- Suppress accidental card-opening clicks immediately following a drag.
- Use `touch-action: pan-y` so users can still scroll vertically on touch devices.
- Mouse cursor: `grab` over deck, `grabbing` while active.

### Card hover

- On the active center card only, gently scale and rotate the inner graphic (`scale(1.08) rotate(-3deg)`) over approximately 1 second.
- Do not apply significant motion to all cards at once.

## 7. Responsive and accessibility requirements

- Desktop at 1440px: full-width layered card composition; title and controls line up along the hero bottom.
- Mobile at 390px: readable intro, manageable card stack, responsive controls and no horizontal overflow.
- Breakpoint: `@media (max-width: 720px)`.
- Keep accessible names for buttons such as `Previous project`, `Next project` and `View selected project`.
- Prefer real `<button>` elements for interactive cards or implement full `role="button"`, tab index and Enter/Space behavior.
- Detail panel should have `role="dialog"`, `aria-modal="true"`, an associated heading, keyboard focus management and a working focus trap.
- Escape closes the overlay; return focus to the trigger.
- Provide alt text for real cover images, ensure visible focus rings and verify color contrast.
- Respect `prefers-reduced-motion: reduce` for cards, scrolling, and marquee.

## 8. Recommended maintainable VS Code project

You can preserve the plain HTML/CSS/JS implementation (simplest), or migrate it to a Vite-powered application. For the latter:

```text
kapil-portfolio/
├── public/
│   └── assets/
│       ├── windows-cover.webp
│       ├── family-cover.webp
│       └── ...
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProjectDeck.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectDialog.jsx
│   │   ├── Marquee.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── projects.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

### Optional React + Vite setup

Run in the VS Code terminal:

```bash
npm create vite@latest kapil-portfolio -- --template react
cd kapil-portfolio
npm install
npm run dev
```

Build accessible components using React state for the selected project and detail modal; move the original design tokens and rules into `global.css`. **The React migration must retain the exact interactions defined in Section 6.** Avoid adding unnecessary libraries. If adding motion libraries, prefer lightweight solutions and reduced-motion support.

## 9. Implementation phases

**Phase 1 — faithful recreation:** Rebuild header, hero, deck, footer, overlay, and card art; match the initial prototype's text, spacing, colors and keyboard behavior.

**Phase 2 — portfolio polish:** Replace CSS artwork with approved project media; add actual projects, verified business outcomes, animation reels, responsive assets and clear calls to action.

**Phase 3 — deeper case studies:** Build project routes/pages with problem, responsibility, constraints, process, solution, evidence, outcomes and reflections. Add motion demos where applicable.

**Phase 4 — production readiness:** Check Lighthouse, keyboard-only navigation, mobile touch interactions, video loading, compressed images, SEO metadata, social preview, domain and deployment.

## 10. Acceptance checklist

- [ ] The page closely matches the original prototype's warm neutral editorial styling.
- [ ] Seven cards are displayed in a layered, looping carousel.
- [ ] Next, Previous, arrow keys, drag, and swipe update the centered card.
- [ ] Active project counter matches the selected card.
- [ ] Center-card click and `↗` open correct project details.
- [ ] Modal closes with Close button or Escape and restores focus.
- [ ] About button scrolls to the About section.
- [ ] The marquee moves gently and respects reduced motion.
- [ ] Layout works at desktop and mobile widths without unwanted horizontal scrolling.
- [ ] Contact email uses a real address before launch.
- [ ] Assets and outcome claims have been reviewed for publication.

## 11. Copy-paste prompt for VS Code / GitHub Copilot / coding agents

Paste this into your VS Code coding assistant **after opening the project folder**:

```text
Act as a senior creative front-end engineer and interaction designer.

Reconstruct the Kapil Gopinathan interactive portfolio website using PORTFOLIO_RECONSTRUCTION.md as the full technical and visual specification. If portfolio-prototype/index.html exists, inspect it first; treat that file as the canonical visual and behavioral reference. Preserve the editorial warm-neutral design, type scale, overlapping seven-card gallery, carousel math, hover animations, drag/swipe behavior, project modal, About section, marquee and dark contact footer.

First inspect the existing files. If the working folder already contains a working single-page prototype, do not overwrite it blindly. Refactor the source into a clean maintainable structure using the existing tech stack unless there is a strong reason to migrate. If starting fresh, prefer React + Vite with vanilla CSS, reusable components and project data stored separately.

Implement keyboard access, reduced-motion handling, mobile responsiveness, real dialog focus trapping, proper semantics and focus restoration. Keep placeholder graphics and copy clearly marked as temporary. Do not invent case-study metrics or confidential client material. Avoid unnecessary dependencies.

Deliver all files and verify that the development server works, with instructions to run, build and edit content. Match the original prototype before adding any new visual features.
```

## 12. What to customize first

1. Replace `hello@example.com` in the contact link with your preferred professional email.
2. Replace the seven placeholder card illustrations with your own work, screenshots, videos or animation stills.
3. Rewrite the first-level project descriptions using publicly shareable, approved details.
4. Add dedicated case studies for Windows, Family, motion work, The Cure, commerce UX and personal experiments.
5. Connect to `kapilgopinathan.com` after choosing a hosting/deployment setup.

---

**Canonical baseline:** The `portfolio-prototype.zip` supplied in this conversation contains the working implementation. This guide is a reconstruction specification, not a substitute for those source files if exact visual fidelity is the goal.
