## Plan: FLIP Project Modal for New Portfolio (DRAFT)

This plan assumes a greenfield React + Tailwind project with no existing files. It builds your requested card-to-modal FLIP flow in four phases: data model, non-animated modal layout, ghost-element animation logic, and usability polish. The approach uses Anime.js only for the morph animation while keeping the modal component purely presentational, matching your requirement that animation lives in Projects logic. The sequence is designed to reduce race conditions: capture origin rect first, mount ghost second, animate third, reveal modal after animation completion, then reverse that exact sequence on close.

**Steps**
1. Initialize project foundation and dependencies: create app scaffold, configure Tailwind, and add Anime.js; create baseline directories src/data, src/components, and app entry wiring in src/App.jsx.
2. Implement Step 1.1 data model in src/data/projects.js: define project objects with id, title, image, shortDescription/fullDescription plus required modal fields problemStatement, techStack (array), challenges, solution, liveLink, repoLink; export as a list consumed by Projects.
3. Implement Step 1.2 modal layout in src/components/ProjectModal.jsx: accept project and onClose props; render fixed inset overlay at z-index 50; include hero image, title, problem/solution sections, challenges, tech stack chips, links, and large top-right close button; keep component presentation-only with no animation logic.
4. Build project grid baseline in src/components/Projects.jsx: render cards from data, ensure each card has stable key/id and clickable wrapper that can provide DOM rect for FLIP origin capture.
5. Implement Step 2.1 state and refs in src/components/Projects.jsx: add activeProject state, isAnimating state, originRect ref, ghostRef, and closeTarget state as needed; in card onClick prevent default, capture getBoundingClientRect from clicked card element, store to originRect, set activeProject, and set animation phase to opening.
6. Implement Step 2.2 ghost element in src/components/Projects.jsx: conditionally render absolute/fixed ghost layer while animating; style to mirror card appearance exactly (same radius/background/shadow classes as card) and ensure it sits above grid but below final modal content.
7. Implement Step 3.1 opening animation useEffect in src/components/Projects.jsx: when activeProject changes null→value, set ghost initial geometry from originRect and animate to viewport target (top/left 0, width/height 100vw/100vh or constrained modal frame, radius to 0) with easeInOutQuad and 400–600ms; on complete, set isAnimating false and reveal ProjectModal content.
8. Implement Step 3.2 closing reverse sequence in src/components/Projects.jsx: modal onClose immediately hides modal content and re-enables ghost at fullscreen start state; animate ghost back to stored originRect; fade opacity near end; on complete clear activeProject and reset animation flags/refs.
9. Implement Step 4.1 scroll lock in src/components/Projects.jsx: side effect on activeProject to set body overflow hidden while open and auto on cleanup/close, including unmount safety cleanup.
10. Implement Step 4.2 responsive behavior in src/components/ProjectModal.jsx and animation geometry in src/components/Projects.jsx: modal uses full width/height on mobile (<768px), larger touch-target close button, and animation destination based on visual viewport-safe measurements to avoid mobile address bar resize issues.
11. Integrate and mount feature in src/App.jsx: render Projects section with consistent container spacing; verify layering and pointer-events so background is non-interactive when modal is open.
12. Add minimal documentation in README.md: setup commands, dependency note for Anime.js, feature behavior summary, and known constraints.

**Verification**
- Run install and dev startup: npm install, npm run dev.
- Validate opening flow: click any project card, confirm ghost morph starts from exact card bounds, modal content appears only after animation completes.
- Validate closing flow: click close, confirm modal content hides first, ghost shrinks to origin card and fades, then DOM cleans active project.
- Validate scroll lock: while modal open body does not scroll; after close scrolling restores.
- Validate responsiveness: mobile emulator widths below 768 show full-screen modal, close button remains easy to tap, and ghost path remains aligned during viewport bar changes.
- Validate regression basics: no console errors, repeated open/close cycles do not leave stale state or locked scrolling.

**Decisions**
- Animation library: Anime.js chosen for explicit control of geometry tweening and completion callbacks.
- Separation of concerns: ProjectModal stays layout-only; Projects owns all timing/state/animation orchestration.
- FLIP shape carrier: single ghost layer used for both open and close to keep transitions symmetric and simpler to debug.
- Mobile viewport handling: destination geometry uses viewport-aware measurements rather than static window-only assumptions.
