# Piste-map implementation

The homepage implements the supplied desktop, tablet, mobile, and mobile-menu designs. The temporary design handoff folder has been removed after implementation.

## Approach

Astro stays in place: the page is static HTML with a single inline SVG, CSS animation, and small scripts for the responsive crop, replay, pause, and mobile menu. No frontend framework or animation dependency was added.

- Mobile: below 768px; tablet layout: 768–1023px; desktop layout: 1024px and above. The hero uses a compact text-and-mountain composition from 768–1199px to keep the illustration prominent at shorter tablet heights.
- The hero and legend share a screen-height container (100svh). The mountain fills the remaining space with a proportional SVG crop, keeping the summit and trails visible. Very short screens can grow beyond one viewport to preserve readable content.
- One SVG adjusts its viewBox to the available space and breakpoint. Mobile uses numbered signs and larger riders, avatar, and finish bubbles.
- The 22.5-second tour plays once, then retains the finished trails and summit avatar. Replay restarts the tour and rider lean.
- Snow and lifts continue after the tour. A small pause button, off-screen suspension, and background-tab suspension prevent unnecessary motion/work. Opening the mobile menu also pauses the main map.
- Reduced motion shows the completed map immediately, with no snow, moving riders, replay, or animation. Browsers without CSS motion-path support get a static map.
- The mobile header stays fixed at the top with an opaque background; section anchors leave room below it.
- The full-screen menu uses a modal dialog, focus containment, Escape dismissal, focus restoration, scroll locking, and staggered entrance animation. Navigation remains available without JavaScript.
- Fonts are self-hosted with their licenses.
- The four trails link to skills on the homepage. The legacy `/#work` anchor still reaches those skills.

## Files

- `src/pages/index.astro`: homepage content and sections.
- `src/layouts/Piste.astro`: homepage document, metadata, and footer.
- `src/components/PisteMap.astro`: illustration and tour.
- `src/components/PisteHeader.astro`: navigation and mobile dialog.
- `src/components/Run.astro`: responsive skill rows.
- `src/data/site.ts`: trail colors and homepage copy.
- `src/styles/piste.css`: layout, typography, and responsive styles.
- `integrations/resume-index.mjs`: serves the existing `/resume/` directory index in development, matching production.

## Work samples

The separate `/work/` page is public. Share it directly. Four approved public sites appear first with links, screenshots and personal contributions. The two demos below them use fictional editorial tasks and distances. The review queue supports grouping, undo and a simulated partial outage. The import example protects a simulated concurrent edit. Both run locally in the browser without persisting any data.

## Validation

Build with `pnpm build`. Check the home and work pages at narrow and desktop widths. Verify that the homepage contains no link to the work page and that the build output contains no old project routes, private screens or outdated PDFs. Test grouped approvals, undo, retry, duplicate skipping and newer edits before publishing.
