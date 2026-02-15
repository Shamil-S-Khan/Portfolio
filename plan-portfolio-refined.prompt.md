## FLIP Modal Implementation Plan (Execution Checklist)

### Phase 0 — Foundation
- [x] Initialize React project scaffold.
- [x] Configure Tailwind CSS.
- [x] Install Anime.js dependency.
- [x] Create base folders: src/data and src/components.
- [x] Render Projects entry point from src/App.jsx.

**Acceptance Criteria**
- [x] App runs locally without build/runtime errors.
- [x] Tailwind classes apply correctly in UI.
- [x] Anime.js is importable in components.

---

### Phase 1 — Preparation & Content Structure

#### Step 1.1 — Expand Project Data Model (src/data/projects.js)
- [x] Add required fields to each project object:
  - [x] problemStatement
  - [x] techStack (array)
  - [x] challenges
  - [x] solution
  - [x] liveLink
  - [x] repoLink
- [x] Keep existing listing fields (id, title, image, summary/description) intact.
- [x] Export data in a format consumed by Projects grid.

**Acceptance Criteria**
- [x] Every project has all required modal fields.
- [x] techStack is an array for every project.
- [x] No undefined/null crashes when rendering details.

#### Step 1.2 — Create Hidden Modal Layout (src/components/ProjectModal.jsx)
- [x] Create ProjectModal component with props: project, onClose.
- [x] Render full-screen fixed overlay container (inset-0, z-50).
- [x] Include layout sections:
  - [x] Large hero image
  - [x] Title
  - [x] Problem statement block
  - [x] Challenges block
  - [x] Solution block
  - [x] Tech stack list/chips
  - [x] Live/Repo links
  - [x] Close button (top-right)
- [x] Keep component animation-free (presentation only).

**Acceptance Criteria**
- [x] Modal displays full project details when provided a project.
- [x] onClose is callable from the close button.
- [x] Component has no internal animation logic.

---

### Phase 2 — FLIP State & Ghost Element

#### Step 2.1 — Refactor Grid State (src/components/Projects.jsx)
- [x] Add state:
  - [x] activeProject
  - [x] isAnimating
- [x] Add refs:
  - [x] originRect
  - [x] ghostRef
- [x] Update project card map onClick handler:
  - [x] Prevent default behavior
  - [x] Capture clicked card getBoundingClientRect()
  - [x] Store rect in originRect
  - [x] Set activeProject from clicked item

**Acceptance Criteria**
- [x] Clicking any card stores correct origin rect.
- [x] activeProject contains full object for clicked item.
- [x] No action occurs when clicking non-card areas.

#### Step 2.2 — Add Ghost Expansion Element (src/components/Projects.jsx)
- [x] Conditionally render Ghost when transition is in progress.
- [x] Position Ghost with absolute/fixed coordinates.
- [x] Match Ghost visuals to card style (background/radius/shadow).
- [x] Ensure layer order: grid < ghost < final modal content.

**Acceptance Criteria**
- [x] Ghost appears at card position before opening animation.
- [x] Ghost style visually matches the originating card.
- [x] Ghost does not block final modal interactions after reveal.

---

### Phase 3 — Animation Implementation

#### Step 3.1 — Opening Animation (src/components/Projects.jsx)
- [x] Add useEffect triggered by activeProject change (null -> object).
- [x] Set Ghost initial geometry from originRect.
- [x] Animate with Anime.js:
  - [x] top/left to target container start
  - [x] width/height to viewport or modal target
  - [x] borderRadius from card radius to 0/target radius
  - [x] duration 400-600ms
  - [x] easing easeInOutQuad
- [x] On animation complete:
  - [x] Mark animation complete
  - [x] Hide Ghost
  - [x] Reveal ProjectModal content

**Acceptance Criteria**
- [x] Expansion starts from exact clicked card location.
- [x] Transition feels smooth and completes within target duration.
- [x] Modal content appears only after Ghost expansion completes.

#### Step 3.2 — Closing Animation (src/components/Projects.jsx)
- [x] Wire modal onClose to reverse transition handler.
- [x] Hide real modal content immediately.
- [x] Show Ghost at full-screen/modal state.
- [x] Animate Ghost back to originRect with reverse geometry.
- [x] Fade Ghost opacity near animation end.
- [x] Cleanup after completion:
  - [x] set activeProject to null
  - [x] reset animation state/refs

**Acceptance Criteria**
- [x] Collapse returns to the original card position.
- [x] Ghost fades at end without abrupt pop.
- [x] activeProject clears and DOM returns to idle state.

---

### Phase 4 — Usability & Hirability Polish

#### Step 4.1 — Scroll Lock (src/components/Projects.jsx)
- [x] On modal open, set document.body.style.overflow = hidden.
- [x] On modal close/unmount, restore overflow = auto.
- [x] Ensure cleanup runs during fast open/close cycles.

**Acceptance Criteria**
- [x] Background page cannot scroll while modal is open.
- [x] Scrolling is restored immediately on close.
- [x] No persistent scroll-lock bug after repeated toggles.

#### Step 4.2 — Mobile Responsiveness (src/components/ProjectModal.jsx + Projects.jsx)
- [x] Modal uses full width/height on screens < 768px.
- [x] Close button remains large and easy to tap at top-right.
- [x] Ghost target geometry uses viewport-safe measurements (supports browser address bar resize behavior).
- [x] Validate orientation change behavior.

**Acceptance Criteria**
- [x] Mobile modal fills viewport reliably.
- [x] Close control is always reachable and touch-friendly.
- [x] Ghost animation path remains aligned on mobile viewport changes.

---

### Final Verification Checklist
- [ ] Open flow works for every card.
- [ ] Close flow works for every card.
- [ ] No console errors during repeated open/close cycles.
- [ ] Layering and pointer interactions are correct.
- [ ] Scroll lock behavior is correct.
- [ ] Mobile layout and touch targets are correct.
- [x] Build succeeds and app runs in development mode.

### Scope Guardrails
- [x] Keep ProjectModal presentation-only (no self-animation).
- [x] Keep animation orchestration in Projects.
- [x] Do not add extra pages/modals/features beyond this flow.
- [x] Use existing design tokens/classes only.
