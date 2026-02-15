import { useEffect, useRef, useState } from 'react'
import { animate } from 'animejs'

const MILESTONES = [
    {
        year: '2024',
        title: 'Final Year Student',
        company: 'Fawash University',
        description: 'Completing Degree in Computer Science, focusing on Software Engineering and AI.',
        category: 'education'
    },
    {
        year: '2023',
        title: 'The Whisper Ledger Hackathon',
        company: 'Innovation Lab',
        description: 'Developed a decentralized encrypted messaging system with blockchain auditing.',
        category: 'hackathon'
    },
    {
        year: '2022',
        title: 'Full Stack Development',
        company: 'Self-Directed',
        description: 'Mastered React, Node.js, and modern CSS frameworks through project-based learning.',
        category: 'certification'
    },
    {
        year: '2021',
        title: 'Journey Began',
        company: 'First Code',
        description: 'Wrote my first line of code and discovered the world of building digital solutions.',
        category: 'origin'
    }
]

const Timeline = () => {
    const sectionRef = useRef(null)
    const lineRef = useRef(null)
    const [scrollProgress, setScrollProgress] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current) return
            const rect = sectionRef.current.getBoundingClientRect()
            const sectionHeight = rect.height
            const viewHeight = window.innerHeight

            // Calculate progress through section
            // Starts drawing when top of section enters viewport, finishes when bottom leaves
            const start = viewHeight * 0.5
            const progress = Math.min(Math.max((start - rect.top) / sectionHeight, 0), 1)
            setScrollProgress(progress)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <section ref={sectionRef} className="relative bg-slate-950 py-32 px-4 md:px-8">
            <div className="mx-auto max-w-4xl">
                <header className="mb-20 text-center">
                    <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl">Experience Journey</h2>
                    <p className="mt-4 text-slate-400">Charting the milestones of my technical growth.</p>
                </header>

                <div className="relative">
                    {/* The Path Line */}
                    <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-slate-900">
                        <div
                            className="w-full bg-gradient-to-b from-purple-500 to-pink-500 transition-all duration-300 ease-out"
                            style={{ height: `${scrollProgress * 100}%` }}
                        />
                    </div>

                    <div className="space-y-24">
                        {MILESTONES.map((milestone, index) => (
                            <MilestoneCard
                                key={index}
                                milestone={milestone}
                                index={index}
                                scrollProgress={scrollProgress}
                                total={MILESTONES.length}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

const MilestoneCard = ({ milestone, index, scrollProgress, total }) => {
    const cardRef = useRef(null)
    const [isVisible, setIsVisible] = useState(false)
    const triggerPoint = (index + 0.5) / total

    useEffect(() => {
        if (scrollProgress >= triggerPoint && !isVisible) {
            setIsVisible(true)
            animate(cardRef.current, {
                opacity: [0, 1],
                translateX: index % 2 === 0 ? [50, 0] : [-50, 0],
                scale: [0.9, 1],
                duration: 800,
                easing: 'easeOutElastic(1, 0.6)'
            })
        }
    }, [scrollProgress, triggerPoint, isVisible, index])

    const isLeft = index % 2 === 0

    return (
        <div className={`relative flex w-full items-center ${isLeft ? 'justify-start' : 'justify-end'}`}>
            {/* Dot on line */}
            <div
                className={`absolute left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 transition-colors duration-500 ${isVisible ? 'border-purple-500 bg-slate-950' : 'border-slate-800 bg-slate-900'}`}
            />

            <div
                ref={cardRef}
                className={`w-[42%] rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl backdrop-blur-sm ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                style={{ transform: 'scale(0.9)', opacity: 0 }}
            >
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-400">{milestone.year}</span>
                <h3 className="mt-2 text-xl font-bold text-slate-100">{milestone.title}</h3>
                <p className="text-sm font-medium text-slate-400">{milestone.company}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">{milestone.description}</p>
            </div>
        </div>
    )
}

export default Timeline
