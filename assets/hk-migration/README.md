# Portfolio Migration — Hong’s Kitchen / Project 002 / v2.0

Updated with owner-confirmed 2024 scope, leadership, research findings and design features. Supersedes v1. Use the existing website's flagship variant and global styles. This is a draft content handoff, not a code patch.

## Files
- `projects/hongs-kitchen-dine-in-takeaway/case-study.md` — canonical narrative, metadata, six chapters and media markers.
- `interview-guide.md` — private 12–15 minute talk track.
- `review-notes.md` — private sources, metric audit, validation questions.
- `chart-data.template.json` — structured research scope, reported/projected outcomes and empty survey data.
- `assets/asset-register.md` — mapping of original export requests and conceptual diagram placements.
- `assets/legacy-reference.png` — original screenshot; private reference only.

## Implementation
1. Inspect the existing repo; reuse the Letterforms/standard case study renderer, existing typography, layout, navigation and design tokens. Extend the optional `flagship` variant; preserve Domino’s and unrelated projects. Use the existing slug and BEYOND THE COUNTER heading, formal project name and summary once.
2. Render the 2024, four-month, four-member metadata and research scope (5 outlets, 20+ staff, 30+ customers). These are scope indicators, not outcome metrics. Display the before/after strip above the detailed chapters. Use the six stable chapter IDs (opportunity, research, strategy, solutions, tradeoffs, impact); allow keyboard-accessible chapter navigation and responsive deep-dive disclosures. Main storyline must stay visible.
3. Parse `<!-- asset: ID -->`, `<!-- section-id: ID -->`, `<!-- deep-dive: ID -->` / `<!-- end-deep-dive -->` and `<!-- metric-group: outcomes -->` as non-rendered editorial markers; map to local approved assets or draft-only placeholders. If Markdown is not native to the site, adapt into its existing data model. Do not expose review notes, interview guide or legacy image in public static assets.
4. Use an evidence-to-design matrix and conceptual before/after and service architecture diagrams; diagram labels must indicate conceptual status. Do not render invented graphs or speculative competitor comparisons. Survey/CSAT labels and counts remain missing. Once verified use accessible HTML tables and labelled chart components. Never coerce null to zero.
5. Outcome metadata: +200% is a projection, not achieved conversion; +70% is an owner-reported NPS change with unit and baseline unresolved. Both have `publishVerified: false`. Hide numeric claims and accompanying unverified prose from public view until source and approval; local draft may show clearly labelled metric cards. Qualitative error reduction and cross-brand adaptation are reported, not independently validated; gate these claims too. No fabricated before/after bars. Do not infer launch status. Render outcome section once, not duplicated cards and prose.
6. Use wide artwork containers and a narrow editorial column, keep intrinsic artwork proportions, lazy-load nonhero assets, support mobile scroll-safe tables and accessible focus/anchors. Use approved brand artwork, not enlarged legacy screenshot. Hero has null src until final export. On missing approved artwork, show draft-only placeholder or omit. Keep `status: draft` and `publishReady: false`; exclude from production routes, navigation, SEO and indexes. No real website repo provided, so no code changes or build tests have been performed.
7. Run existing build, lint and tests; check 320, 375, 768, 1024, 1440 widths, chapter nav, keyboard access, no overflow/broken links, draft exclusion and existing pages. Report changed files and outstanding content/asset items.

## VS Code prompt
Read this README and the v2 canonical case-study.md. Update the existing Hong’s Kitchen project using the flagship layout, preserving existing global design and all unrelated pages. Use the confirmed 2024 metadata and research scope, transformation strip, evidence-to-design matrix, four feature chapters within the solutions section, service trade-offs and outcomes. Add only reusable components consistent with the existing stack. Keep high-resolution assets mapped by ID and placeholders draft-only. Enforce metric evidence types and publication gates from chart-data.template.json; do not invent survey data or claim achieved conversion, NPS point change or rollout status. Keep the project unpublished until approved. Run existing tests and report changed files, routes and blockers.
