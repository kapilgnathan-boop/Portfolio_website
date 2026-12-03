# Portfolio case study migration kit — v2.0

## Purpose
Migrate legacy portfolio projects into the existing new editorial case study template, beginning with Domino’s Address Fix. This package is a content and implementation handoff, not a replacement website or a patch tested against your repository. The website source was not supplied. Inspect your actual codebase before applying the instructions.

## Package contents
- `projects/dominos-address-fix/case-study.md`: owner-updated draft project copy, YAML frontmatter and section image references.
- `projects/dominos-address-fix/review-notes.md`: internal source audit, confirmation questions and asset register. Never render publicly.
- `projects/dominos-address-fix/assets/`: four low-resolution original screenshot crops, for local reference only.
- `templates/case-study.template.md`: reusable starter for future projects.

## Layout adaptation
Keep the existing site navigation, typography, spacing tokens, white background, broad editorial headline and central reading column from the Letterforms template. Replace content and hero, not the global design system. Project data should drive a reusable template, rather than hardcoding a separate page per project.

Suggested order:
1. Year/category eyebrow, short responsive display title (ADDRESS FIX), centered intro; preserve full project title in project listing and document title. The Markdown H1 must not produce a second visible title.
2. Full-width hero artwork; use intrinsic ratio (reference 555:278), no fixed aspect-ratio crop that hides interfaces. If the template reserves a taller hero, fit the complete asset on a suitable neutral/lavender canvas.
3. Optional impact block: display only 94% (location-access permission enablement), centered with its label; use a single-metric treatment instead of three empty columns. This is owner-reconfirmed but publication clearance remains pending. Keep 51% as source-attributed challenge context; the historical 100% and 50% outcomes are withheld from public copy. The reference hero contains a 50% claim and must be replaced or edited before publication. For other projects, adapt the metric grid to the number of approved metrics.
4. Optional project metadata: client, date, industry, platform, role, team, duration and services. Hide absent values; do not show placeholder text in public.
5. Narrow narrative column: Vision, Business & User Challenge, My Role & Design Strategy, Interaction & Visual Design.
6. Full-width supporting flow images, each placed with its corresponding narrative section and caption. On desktop use the existing hero/content-wide container; on mobile fit complete image without crop, and optionally offer accessible zoom for detailed artwork. Do not place the images all at the end.
7. Result and Takeaway, followed by existing next-project/footer pattern if present.

Reference-derived suggested responsive rules (not measurements of the actual source code): outer gutters 16–32 px depending on screen; text column max about 680–760 px or existing template width; scale headline using existing responsive type tokens or clamp, wrapping naturally if required; avoid horizontal overflow at 320 px; preserve image aspect ratios; captions wrap. Metrics can be centered as a single feature, or use a flexible grid for multiple approved metrics and stack on narrow screens. Preserve keyboard accessibility, alt text, heading hierarchy, color contrast and existing reduced-motion behavior. Use lazy loading on non-hero images and explicit image dimensions when known.

## Content model and publishing safeguards
- Frontmatter is the single source for slug, display/full titles, summary, metadata, hero and optional metrics. Markdown H2 blocks are ordered narrative sections; section IDs are comments for stable mapping, not public copy. Use safe Markdown rendering; never execute arbitrary source content.
- Preserve existing app's routing, styling and data architecture. If no Markdown loader exists, convert frontmatter/sections into the repository's existing data model; do not add a framework or dependency without need. Keep the original Markdown as the editorial source.
- Draft visibility: `status: draft`, `publishReady: false` and `hero.referenceOnly: true` must keep the case study and source screenshot crops out of the public production build and index. Preview in local development only; public route should remain absent or hidden until approved. Do not put private draft assets in a publicly served static folder.
- `verification` strings are internal, not public UI. Unconfirmed metrics must not appear as verified results; omit or revise corresponding Results text before publication if not confirmed. Use the owner-confirmed role, four-month duration, four-member team, research inputs and root causes. Do not infer team disciplines, research sample sizes, validation methods, platform scope, or technical implementation. No real customer addresses or private data should remain in final assets.
- Suggested final images: export original artwork from Figma/design tools at 1600–2400 px wide as appropriate to their detail and display size; preserve aspect ratio and use optimized web formats. Do not upscale screenshot crops as a substitute. Replace file references, update alt text and review before setting publishReady true.

## Paste this prompt into your VS Code coding assistant

> Inspect my existing portfolio repository and locate the current editorial work-detail template (the page currently using LETTERFORMS and sample case-study content). Use the existing design system, typography, navigation, routing, breakpoints, and components. Treat `projects/dominos-address-fix/case-study.md` in this migration kit as the editorial content source. Implement a data-driven case study for the slug `dominos-address-fix`, with short display title ADDRESS FIX and full project title Domino’s Address Fix. Reuse the current content loading strategy or add the smallest compatible adapter. Do not create an unrelated site or rewrite other pages. Render the summary only once, preserve a single H1, render project metadata only when present, and position the three flow images with the corresponding narrative sections. Read this README for layout and publishing rules. Keep this project local-preview-only while publishReady is false; screenshot assets are reference-only, not production assets. Do not render review-notes.md or verification fields. For this draft, feature 94% as the only headline metric; do not restore 100% or 50% from the legacy screenshot. Keep 51% in challenge context only. Do not show unapproved metrics on public pages. Use original cleared artwork without the withheld 50% claim. Support mobile, accessible image captions and normal heading hierarchy. Preserve full artwork without cropping. Use the existing test/build commands and check desktop and mobile layouts at 320, 375, 768, 1024 and 1440 CSS px where practical. Report changed files, route, test results and unresolved issues. Do not mark the project publish-ready or invent missing content. Preserve the approved-by-owner project details and the proposed first-person reflection for editorial review. Make the component reusable for the next project.

## Repeatable migration workflow

1. **Intake** — supply one old project screenshot, source link or document; provide original art if available. Identify title, category and project date. Multiple projects may be batched if separately named.
2. **Extract** — capture all source-stated facts, metrics, responsibilities, artifacts and narrative; distinguish observed design from inference. Record uncertainties and source locations in review-notes.md.
3. **Adapt** — draft source-aligned copy and select relevant modules: product design (problem/strategy/solutions/outcomes); motion (intent/storyboard/motion principles/execution); art and workshops (vision/craft/process/participant outcomes); filmmaking (concept/production/craft/film/reflection). Do not force UX metrics onto art projects.
4. **Review** — confirm ownership, dates, evidence, public permissions and personal learning. Replace reference screenshots with original approved art. Omit unknown fields rather than leaving dummy text.
5. **Handoff** — deliver a folder named for the project slug with case-study.md, review-notes.md and approved or clearly marked reference assets. Use the same frontmatter keys and ordered section conventions.
6. **Implement** — coding assistant adds project data to the reusable renderer, checks responsive behavior and build/tests. Keep drafts out of production.
7. **Publish** — owner approves final copy, assets and analytics; change status and publishReady only after verification; check project card, detail route, image loading, navigation and metadata.

## Per-project intake questions
Project title/category/date; original source and assets; personal role and team; problem or creative intent; process and key decisions; constraints; deliverables; outcomes and how verified; reflection; public-release permission. Ask only questions the source does not answer. Record any unknowns and continue drafting the supported portions.
