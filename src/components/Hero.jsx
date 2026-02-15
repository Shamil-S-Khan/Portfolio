import { useEffect, useRef, useState, useCallback } from 'react'
import { animate, stagger, createTimeline } from 'animejs'

const GLITCH_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/'
const FULL_NAME = 'Shamil Sajjad'
const PARTICLE_COUNT = 60

// ─── Glitch Decode Hook ────────────────────────────────────────────
function useGlitchDecode(finalText, { delay = 0, duration = 1200, staggerMs = 40 } = {}) {
    const [display, setDisplay] = useState(() => finalText.replace(/[^ ]/g, ' '))

    useEffect(() => {
        const chars = finalText.split('')
        const resolved = new Array(chars.length).fill(false)
        let frameId
        let scrambleId

        // scramble unresolved positions every 50ms
        scrambleId = setInterval(() => {
            setDisplay(
                chars
                    .map((ch, i) => {
                        if (ch === ' ') return ' '
                        if (resolved[i]) return ch
                        return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
                    })
                    .join('')
            )
        }, 50)

        // stagger-resolve each letter
        const timeouts = chars.map((ch, i) => {
            if (ch === ' ') {
                resolved[i] = true
                return null
            }
            return setTimeout(() => {
                resolved[i] = true
            }, delay + i * staggerMs)
        })

        // cleanup once all resolved
        const cleanupTimeout = setTimeout(() => {
            clearInterval(scrambleId)
            setDisplay(finalText)
        }, delay + chars.length * staggerMs + 200)

        return () => {
            clearInterval(scrambleId)
            cancelAnimationFrame(frameId)
            timeouts.forEach((t) => t && clearTimeout(t))
            clearTimeout(cleanupTimeout)
        }
    }, [finalText, delay, duration, staggerMs])

    return display
}

// ─── Magnetic Button Hook ──────────────────────────────────────────
function useMagnetic(ref, strength = 0.3) {
    useEffect(() => {
        const el = ref.current
        if (!el) return

        const handleMove = (e) => {
            const rect = el.getBoundingClientRect()
            const cx = rect.left + rect.width / 2
            const cy = rect.top + rect.height / 2
            const dx = e.clientX - cx
            const dy = e.clientY - cy
            // only attract within a radius
            const dist = Math.sqrt(dx * dx + dy * dy)
            const maxDist = Math.max(rect.width, rect.height) * 1.5

            if (dist < maxDist) {
                const pull = 1 - dist / maxDist
                animate(el, {
                    translateX: dx * strength * pull,
                    translateY: dy * strength * pull,
                    duration: 300,
                    easing: 'easeOutQuad',
                })
            }
        }

        const handleLeave = () => {
            animate(el, {
                translateX: 0,
                translateY: 0,
                duration: 600,
                easing: 'easeOutElastic(1, 0.4)',
            })
        }

        el.addEventListener('mousemove', handleMove)
        el.addEventListener('mouseleave', handleLeave)

        return () => {
            el.removeEventListener('mousemove', handleMove)
            el.removeEventListener('mouseleave', handleLeave)
        }
    }, [ref, strength])
}

// ─── Particle ──────────────────────────────────────────────────────
function Particle({ containerRef }) {
    const dotRef = useRef(null)

    useEffect(() => {
        const dot = dotRef.current
        const container = containerRef.current
        if (!dot || !container) return

        const w = container.offsetWidth
        const h = container.offsetHeight

        // random start position
        dot.style.left = `${Math.random() * w}px`
        dot.style.top = `${Math.random() * h}px`

        const moveToRandom = () => {
            animate(dot, {
                left: `${Math.random() * w}px`,
                top: `${Math.random() * h}px`,
                duration: 8000 + Math.random() * 12000,
                easing: 'linear',
                onComplete: moveToRandom,
            })
        }

        // initial fade in
        animate(dot, {
            opacity: [0, 0.15 + Math.random() * 0.35],
            duration: 1000 + Math.random() * 2000,
            easing: 'easeOutQuad',
            onComplete: moveToRandom,
        })

        return () => {
            // anime v4 doesn't need explicit cleanup for completed anims
        }
    }, [containerRef])

    return (
        <div
            ref={dotRef}
            className="absolute rounded-full bg-purple-400/60"
            style={{
                width: `${1.5 + Math.random() * 2.5}px`,
                height: `${1.5 + Math.random() * 2.5}px`,
                opacity: 0,
            }}
        />
    )
}

// ─── Hero Component ────────────────────────────────────────────────
const Hero = () => {
    const decodedName = useGlitchDecode(FULL_NAME, { delay: 600, staggerMs: 50 })
    const containerRef = useRef(null)
    const roleRef = useRef(null)
    const nameRef = useRef(null)
    const taglineRef = useRef(null)
    const buttonsRef = useRef(null)
    const scrollRef = useRef(null)
    const btnPrimaryRef = useRef(null)
    const btnSecondaryRef = useRef(null)

    // Magnetic buttons
    useMagnetic(btnPrimaryRef, 0.35)
    useMagnetic(btnSecondaryRef, 0.25)

    // Staggered entrance timeline
    useEffect(() => {
        const tl = createTimeline({
            defaults: { duration: 700, easing: 'easeOutQuad' },
        })

        tl.add(roleRef.current, {
            opacity: [0, 1],
            translateY: ['-20px', '0px'],
        })
            .add(nameRef.current, {
                opacity: [0, 1],
                scale: [0.9, 1],
            }, '-=400')
            .add(taglineRef.current, {
                opacity: [0, 1],
                translateY: ['20px', '0px'],
            }, '-=400')
            .add(buttonsRef.current, {
                opacity: [0, 1],
                translateY: ['15px', '0px'],
            }, '-=300')
            .add(scrollRef.current, {
                opacity: [0, 1],
            }, '-=200')
    }, [])

    return (
        <section
            ref={containerRef}
            className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
        >
            {/* ─── Constellation Particles ─── */}
            <div className="absolute inset-0 pointer-events-none">
                {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
                    <Particle key={i} containerRef={containerRef} />
                ))}
            </div>

            {/* ─── Ambient gradient pulse ─── */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-purple-600/30 blur-[120px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-cyan-500/20 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            {/* ─── Content ─── */}
            <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8">
                {/* Role label */}
                <p
                    ref={roleRef}
                    className="text-sm uppercase tracking-[0.3em] text-slate-400"
                    style={{ opacity: 0 }}
                >
                    Full Stack Developer
                </p>

                {/* Glitch-decoded name */}
                <h1
                    ref={nameRef}
                    className="mt-4 bg-gradient-to-r from-slate-100 via-purple-200 to-slate-100 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl md:text-7xl lg:text-8xl"
                    style={{ opacity: 0, fontFamily: "'Inter', 'Segoe UI', sans-serif" }}
                >
                    <span className="inline-block font-mono tracking-normal">{decodedName}</span>
                </h1>

                {/* Tagline */}
                <p
                    ref={taglineRef}
                    className="mx-auto mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl md:text-2xl"
                    style={{ opacity: 0 }}
                >
                    Building exceptional digital experiences with modern web technologies
                </p>

                {/* Buttons */}
                <div
                    ref={buttonsRef}
                    className="mt-10 flex flex-wrap items-center justify-center gap-4"
                    style={{ opacity: 0 }}
                >
                    <a
                        ref={btnPrimaryRef}
                        href="#projects"
                        className="group relative inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-3 text-sm font-medium text-white transition-shadow hover:shadow-lg hover:shadow-purple-500/50"
                    >
                        View My Work
                        <svg
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>

                    <a
                        ref={btnSecondaryRef}
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/50 px-8 py-3 text-sm font-medium text-slate-100 transition-all hover:border-slate-600 hover:bg-slate-800/50"
                    >
                        Get In Touch
                    </a>
                </div>
            </div>

            {/* ─── Scroll indicator ─── */}
            <div
                ref={scrollRef}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
                style={{ opacity: 0 }}
            >
                <a href="#projects" className="flex flex-col items-center gap-2 text-slate-400 transition-colors hover:text-slate-300">
                    <span className="text-xs uppercase tracking-wider">Scroll</span>
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </a>
            </div>
        </section>
    )
}

export default Hero
