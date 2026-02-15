import { animate, stagger } from 'animejs'
import { useEffect, useRef, useState, useCallback } from 'react'
import ProjectModal from './ProjectModal'
import { projects } from '../data/projects'

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [animationDirection, setAnimationDirection] = useState(null)
  const [cardsAnimated, setCardsAnimated] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const originRect = useRef(null)
  const ghostRef = useRef(null)
  const cardsRef = useRef([])
  const sliderRef = useRef(null)

  // ─── Viewport helper ───
  const getViewportMetrics = () => {
    const viewport = window.visualViewport
    if (viewport) {
      return {
        top: viewport.offsetTop,
        left: viewport.offsetLeft,
        width: viewport.width,
        height: viewport.height,
      }
    }
    return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
  }

  // ─── Card click → FLIP open ───
  const handleCardClick = (event, project) => {
    event.preventDefault()
    if (isAnimating || activeProject) return

    const clickedCard = event.currentTarget
    const rect = clickedCard.getBoundingClientRect()

    originRect.current = {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    }

    setIsAnimating(true)
    setIsModalVisible(false)
    setAnimationDirection('opening')
    setActiveProject(project)
  }

  // ─── Close modal ───
  const handleClose = () => {
    if (!activeProject || !originRect.current) return
    setIsModalVisible(false)
    setIsAnimating(true)
    setAnimationDirection('closing')
  }

  // ─── Scroll lock ───
  useEffect(() => {
    if (!activeProject) {
      document.body.style.overflow = 'auto'
      return
    }
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = 'auto' }
  }, [activeProject])

  // ─── Escape key ───
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && activeProject) handleClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [activeProject])

  // ─── Domino Rise entrance ───
  useEffect(() => {
    const slider = sliderRef.current
    if (!slider || cardsAnimated) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !cardsAnimated) {
            setCardsAnimated(true)
            animate(cardsRef.current.filter(Boolean), {
              opacity: [0, 1],
              translateY: [60, 0],
              scale: [0.95, 1],
              delay: stagger(120),
              duration: 800,
              easing: 'easeOutElastic(1, 0.6)',
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.15 }
    )
    observer.observe(slider)
    return () => observer.disconnect()
  }, [cardsAnimated])

  // ─── FLIP animation (GPU-accelerated) ───
  useEffect(() => {
    if (!activeProject || !isAnimating || !animationDirection) return

    const ghostEl = ghostRef.current
    const rect = originRect.current
    if (!ghostEl || !rect) return

    const viewport = getViewportMetrics()
    let animation

    if (animationDirection === 'opening') {
      const scaleX = viewport.width / rect.width
      const scaleY = viewport.height / rect.height
      const translateX = viewport.left - rect.left
      const translateY = viewport.top - rect.top

      animation = animate(ghostEl, {
        translateX: [0, translateX + (viewport.width - rect.width * scaleX) / 2],
        translateY: [0, translateY + (viewport.height - rect.height * scaleY) / 2],
        scaleX: [1, scaleX],
        scaleY: [1, scaleY],
        borderRadius: [12, 0],
        duration: 600,
        easing: 'easeInOutExpo',
        onComplete: () => {
          setIsAnimating(false)
          setIsModalVisible(true)
          setAnimationDirection(null)
        },
      })
    } else {
      const scaleX = viewport.width / rect.width
      const scaleY = viewport.height / rect.height
      const translateX = viewport.left - rect.left
      const translateY = viewport.top - rect.top

      ghostEl.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`

      animation = animate(ghostEl, {
        translateX: 0,
        translateY: 0,
        scaleX: 1,
        scaleY: 1,
        borderRadius: [0, 12],
        opacity: [1, 1, 0],
        duration: 500,
        easing: 'easeInOutExpo',
        onComplete: () => {
          setIsAnimating(false)
          setIsModalVisible(false)
          setAnimationDirection(null)
          setActiveProject(null)
        },
      })
    }

    return () => { animation?.pause() }
  }, [activeProject, animationDirection, isAnimating])

  // ─── Scroll tracking for active dot ───
  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    const onScroll = () => {
      const scrollLeft = slider.scrollLeft
      const cardWidth = slider.firstElementChild?.offsetWidth || 1
      const gap = 24 // gap-6 = 1.5rem = 24px
      const idx = Math.round(scrollLeft / (cardWidth + gap))
      setActiveIndex(Math.min(idx, projects.length - 1))
    }

    slider.addEventListener('scroll', onScroll, { passive: true })
    return () => slider.removeEventListener('scroll', onScroll)
  }, [])

  // ─── Navigation ───
  const scrollTo = useCallback((direction) => {
    const slider = sliderRef.current
    if (!slider) return

    const cardWidth = slider.firstElementChild?.offsetWidth || 400
    const gap = 24
    const scrollAmount = cardWidth + gap

    slider.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }, [])

  const scrollToDot = useCallback((index) => {
    const slider = sliderRef.current
    if (!slider) return

    const cardWidth = slider.firstElementChild?.offsetWidth || 400
    const gap = 24

    slider.scrollTo({
      left: index * (cardWidth + gap),
      behavior: 'smooth',
    })
  }, [])

  // ─── Ghost style ───
  const ghostStyle =
    activeProject && originRect.current
      ? {
        top: `${originRect.current.top}px`,
        left: `${originRect.current.left}px`,
        width: `${originRect.current.width}px`,
        height: `${originRect.current.height}px`,
        borderRadius: '12px',
        opacity: 1,
        transformOrigin: 'top left',
        willChange: 'transform, opacity',
      }
      : undefined

  const showGhost = activeProject && isAnimating && !isModalVisible

  // ─── Render ───
  return (
    <>
      <section className="relative w-full py-16 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <header className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Portfolio</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Projects</h1>
              <p className="mt-3 max-w-2xl text-slate-300">
                A curated selection of build-focused case studies — slide to explore.
              </p>
            </div>

            {/* Navigation Arrows */}
            <div className="hidden items-center gap-3 md:flex">
              <button
                type="button"
                onClick={() => scrollTo('left')}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900 transition-all duration-300 hover:border-purple-500 hover:bg-purple-500/10"
                aria-label="Scroll left"
              >
                <svg className="h-5 w-5 text-slate-400 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scrollTo('right')}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900 transition-all duration-300 hover:border-purple-500 hover:bg-purple-500/10"
                aria-label="Scroll right"
              >
                <svg className="h-5 w-5 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </header>
        </div>

        {/* ─── Horizontal Slider ─── */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory px-[max(1rem,calc((100vw-72rem)/2+1rem))] pb-6 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {projects.map((project, index) => (
            <a
              key={project.id}
              ref={(el) => (cardsRef.current[index] = el)}
              href={project.liveLink}
              onClick={(event) => handleCardClick(event, project)}
              className="group flex-none snap-start cursor-pointer overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 shadow-lg shadow-slate-950/40 opacity-0 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:border-slate-700 hover:shadow-xl hover:shadow-purple-900/30"
              style={{ width: 'min(85vw, 380px)', willChange: 'transform' }}
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="space-y-3 p-5">
                <h2 className="text-xl font-semibold text-slate-100 transition-transform duration-300 group-hover:translate-x-2">
                  {project.title}
                </h2>
                <p className="line-clamp-3 text-sm text-slate-300 transition-transform duration-300 delay-75 group-hover:translate-x-1">
                  {project.shortDescription}
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-slate-400 transition-transform duration-300 delay-150 group-hover:translate-x-1">
                  {project.techStack.slice(0, 3).join(' • ')}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* ─── Progress Dots ─── */}
        <div className="mx-auto mt-6 flex max-w-6xl items-center justify-center gap-2 px-4">
          {projects.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => scrollToDot(index)}
              className={`h-2 rounded-full transition-all duration-300 ${index === activeIndex
                  ? 'w-8 bg-purple-500'
                  : 'w-2 bg-slate-700 hover:bg-slate-600'
                }`}
              aria-label={`Go to project ${index + 1}`}
            />
          ))}
        </div>

        {/* ─── Ghost Element for FLIP ─── */}
        {showGhost ? (
          <div
            ref={ghostRef}
            className="pointer-events-none fixed z-50 overflow-hidden shadow-2xl shadow-purple-900/40"
            style={ghostStyle}
            aria-hidden="true"
          >
            <img src={activeProject.image} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
          </div>
        ) : null}
      </section>

      {activeProject && isModalVisible ? <ProjectModal project={activeProject} onClose={handleClose} /> : null}
    </>
  )
}

export default Projects
