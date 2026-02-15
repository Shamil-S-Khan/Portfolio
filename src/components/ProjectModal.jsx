import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'

const ProjectModal = ({ project, onClose }) => {
  const closeButtonRef = useRef(null)
  const overlayRef = useRef(null)
  const contentRef = useRef(null)
  const sectionsRef = useRef([])

  // Staggered content entrance after mount
  useEffect(() => {
    const sections = sectionsRef.current.filter(Boolean)
    if (sections.length === 0) return

    // Overlay fades in
    animate(overlayRef.current, {
      opacity: [0, 1],
      duration: 300,
      easing: 'easeOutQuad',
    })

    // Content sections slide up staggered
    animate(sections, {
      opacity: [0, 1],
      translateY: [40, 0],
      delay: stagger(80, { start: 100 }),
      duration: 600,
      easing: 'easeOutQuad',
    })

    // Auto-focus close button after entrance
    setTimeout(() => closeButtonRef.current?.focus(), 400)
  }, [])

  // Reverse exit: content fades out first, THEN calls onClose
  const handleCloseWithAnimation = () => {
    const sections = sectionsRef.current.filter(Boolean)

    // Content slides down & fades out
    animate(sections.reverse(), {
      opacity: [1, 0],
      translateY: [0, 30],
      delay: stagger(50),
      duration: 250,
      easing: 'easeInQuad',
    })

    // Overlay fades out
    animate(overlayRef.current, {
      opacity: [1, 0],
      duration: 300,
      delay: 150,
      easing: 'easeInQuad',
      onComplete: () => {
        onClose()
      },
    })
  }

  if (!project) {
    return null
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/95 backdrop-blur-sm"
      style={{ opacity: 0 }}
    >
      <div className="mx-auto min-h-[100dvh] w-full bg-slate-950 text-slate-100 md:max-w-5xl md:px-6 md:py-8">
        <article className="relative min-h-[100dvh] w-full bg-slate-900 md:min-h-0 md:rounded-2xl md:border md:border-slate-800 md:shadow-2xl">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleCloseWithAnimation}
            className="absolute right-4 top-4 z-10 inline-flex h-14 w-14 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 text-3xl font-semibold text-slate-100 transition hover:bg-slate-800 hover:rotate-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 md:right-3 md:top-3 md:h-12 md:w-12 md:text-2xl"
            aria-label="Close project details"
          >
            ×
          </button>

          {/* Hero image */}
          <div
            ref={(el) => (sectionsRef.current[0] = el)}
            style={{ opacity: 0 }}
          >
            <img src={project.image} alt={project.title} className="h-64 w-full object-cover sm:h-80 md:rounded-t-2xl" />
          </div>

          <div className="space-y-8 p-6 sm:p-8">
            {/* Header */}
            <header
              ref={(el) => (sectionsRef.current[1] = el)}
              style={{ opacity: 0 }}
            >
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h2>
              <p className="mt-3 text-slate-300">{project.fullDescription}</p>
            </header>

            {/* Problem / Solution grid */}
            <section
              ref={(el) => (sectionsRef.current[2] = el)}
              className="grid gap-6 md:grid-cols-2"
              style={{ opacity: 0 }}
            >
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-5">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Problem</h3>
                <p className="mt-3 text-slate-200">{project.problemStatement}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-5">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Solution</h3>
                <p className="mt-3 text-slate-200">{project.solution}</p>
              </div>
            </section>

            {/* Challenges */}
            <section
              ref={(el) => (sectionsRef.current[3] = el)}
              className="rounded-xl border border-slate-800 bg-slate-950/40 p-5"
              style={{ opacity: 0 }}
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Challenges</h3>
              <p className="mt-3 text-slate-200">{project.challenges}</p>
            </section>

            {/* Tech Stack */}
            <section
              ref={(el) => (sectionsRef.current[4] = el)}
              style={{ opacity: 0 }}
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Tech Stack</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-sm text-slate-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>

            {/* Links */}
            <section
              ref={(el) => (sectionsRef.current[5] = el)}
              className="flex flex-wrap gap-3 pb-2"
              style={{ opacity: 0 }}
            >
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-white"
              >
                Live Demo
              </a>
              <a
                href={project.repoLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-lg border border-slate-700 bg-transparent px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-800"
              >
                Repository
              </a>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}

export default ProjectModal
