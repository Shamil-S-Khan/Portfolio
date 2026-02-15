import { useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'

const SKILLS = [
    { id: 'react', label: 'React', category: 'frontend', connections: ['js', 'tailwind', 'nextjs'] },
    { id: 'js', label: 'JavaScript', category: 'language', connections: ['react', 'node', 'ts'] },
    { id: 'ts', label: 'TypeScript', category: 'language', connections: ['js', 'react', 'node'] },
    { id: 'node', label: 'Node.js', category: 'backend', connections: ['js', 'express', 'mongo'] },
    { id: 'express', label: 'Express', category: 'backend', connections: ['node', 'mongo'] },
    { id: 'mongo', label: 'MongoDB', category: 'database', connections: ['node', 'express'] },
    { id: 'tailwind', label: 'Tailwind', category: 'frontend', connections: ['react', 'nextjs'] },
    { id: 'nextjs', label: 'Next.js', category: 'frontend', connections: ['react', 'tailwind'] },
    { id: 'python', label: 'Python', category: 'language', connections: ['js', 'mongo'] },
]

const Skills = () => {
    const containerRef = useRef(null)
    const [nodes, setNodes] = useState([])
    const [hoveredNode, setHoveredNode] = useState(null)
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

    useEffect(() => {
        if (!containerRef.current) return

        const width = containerRef.current.offsetWidth
        const height = containerRef.current.offsetHeight
        setDimensions({ width, height })

        const initialNodes = SKILLS.map(skill => ({
            ...skill,
            x: Math.random() * (width - 120) + 60,
            y: Math.random() * (height - 120) + 60,
            // Random targets for Anime.js
            tx: (Math.random() - 0.5) * 40,
            ty: (Math.random() - 0.5) * 40
        }))

        setNodes(initialNodes)
    }, [])

    // Smooth drifting using Anime.js on each node ref? 
    // Actually, for a dependency graph where lines need to follow, 
    // a requestAnimationFrame loop that updates a REF and then a single re-render or 
    // canvas would be better. But for 9 nodes, state is fine if we are efficient.
    // Let's use a single RAF loop but with less heavy state updates if possible.

    useEffect(() => {
        if (nodes.length === 0) return

        let frame
        const moveNodes = () => {
            setNodes(prev => prev.map(node => {
                let nx = node.x + (node.vx || (Math.random() - 0.5) * 0.4)
                let ny = node.y + (node.vy || (Math.random() - 0.5) * 0.4)
                let vx = node.vx || (Math.random() - 0.5) * 0.4
                let vy = node.vy || (Math.random() - 0.5) * 0.4

                if (nx < 60 || nx > dimensions.width - 60) vx *= -1
                if (ny < 60 || ny > dimensions.height - 60) vy *= -1

                return { ...node, x: nx, y: ny, vx, vy }
            }))
            frame = requestAnimationFrame(moveNodes)
        }

        frame = requestAnimationFrame(moveNodes)
        return () => cancelAnimationFrame(frame)
    }, [nodes.length, dimensions])

    const isConnected = (id1, id2) => {
        const s1 = SKILLS.find(s => s.id === id1)
        const s2 = SKILLS.find(s => s.id === id2)
        return s1?.connections.includes(id2) || s2?.connections.includes(id1)
    }

    return (
        <section className="relative h-[700px] w-full overflow-hidden bg-slate-950 py-24 px-4 md:px-8">
            <div className="mx-auto max-w-6xl h-full flex flex-col">
                <header className="mb-12 text-center">
                    <h2 className="text-3xl font-bold text-slate-100 sm:text-4xl tracking-tight">Skills Neural Network</h2>
                    <p className="mt-4 text-slate-400">An interactive visualization of my technical stack and its interconnections.</p>
                </header>

                <div ref={containerRef} className="relative flex-1 w-full rounded-3xl border border-slate-800 bg-slate-900/20 backdrop-blur-md overflow-hidden">
                    <div className="noise-bg absolute inset-0 opacity-10" />

                    {/* SVG for connections */}
                    <svg className="absolute inset-0 h-full w-full pointer-events-none">
                        {nodes.map((n1, i) =>
                            nodes.slice(i + 1).map(n2 => {
                                if (!isConnected(n1.id, n2.id)) return null

                                const isHighlighted = hoveredNode && (hoveredNode === n1.id || hoveredNode === n2.id)
                                const isDimmed = hoveredNode && !isHighlighted

                                return (
                                    <line
                                        key={`${n1.id}-${n2.id}`}
                                        x1={n1.x}
                                        y1={n1.y}
                                        x2={n2.x}
                                        y2={n2.y}
                                        stroke={isHighlighted ? '#a855f7' : '#334155'}
                                        strokeWidth={isHighlighted ? 2 : 1}
                                        strokeOpacity={isDimmed ? 0.05 : 0.4}
                                        className="transition-all duration-500"
                                    />
                                )
                            })
                        )}
                    </svg>

                    {/* Nodes */}
                    {nodes.map(node => {
                        const isHighlighted = hoveredNode === node.id || (hoveredNode && isConnected(hoveredNode, node.id))
                        const isDimmed = hoveredNode && !isHighlighted

                        return (
                            <div
                                key={node.id}
                                onMouseEnter={() => setHoveredNode(node.id)}
                                onMouseLeave={() => setHoveredNode(null)}
                                className={`absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-800 shadow-2xl transition-all duration-500 will-change-transform ${isHighlighted ? 'z-10 scale-125 border-purple-500 shadow-purple-500/30 bg-slate-900' : ''} ${isDimmed ? 'opacity-30 grayscale blur-[1px]' : ''}`}
                                style={{
                                    left: node.x,
                                    top: node.y,
                                }}
                            >
                                <div className={`text-[10px] font-bold uppercase tracking-widest text-slate-300 pointer-events-none ${isHighlighted ? 'text-purple-400 scale-110' : ''}`}>
                                    {node.label}
                                </div>
                                {isHighlighted && (
                                    <div className="absolute inset-0 rounded-full animate-pulse border border-purple-500/50" />
                                )}
                            </div>
                        )
                    })}

                    <div className="absolute bottom-6 right-8 text-[10px] font-mono text-slate-500 uppercase tracking-[0.3em]">
                        Dependency Graph v1.0
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skills
