import { useEffect, useRef, useState } from 'react'
import { animate } from 'animejs'

const Cursor = () => {
    const ringRef = useRef(null)
    const dotRef = useRef(null)
    const [isHovering, setIsHovering] = useState(false)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const ring = ringRef.current
        const dot = dotRef.current
        if (!ring || !dot) return

        const moveCursor = (e) => {
            if (!isVisible) setIsVisible(true)

            const { clientX: x, clientY: y } = e

            // Dot follows instantly
            dot.style.transform = `translate(${x}px, ${y}px)`

            // Ring follows with lag via Anime.js
            animate(ring, {
                translateX: x,
                translateY: y,
                duration: 500,
                easing: 'easeOutExpo'
            })
        }

        const handleMouseDown = () => {
            animate(ring, {
                scale: 0.8,
                duration: 150,
                easing: 'easeOutQuad'
            })
        }

        const handleMouseUp = () => {
            animate(ring, {
                scale: 1,
                duration: 300,
                easing: 'easeOutElastic(1, .6)'
            })
        }

        const handleMouseOver = (e) => {
            const target = e.target
            const isClickable =
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                target.classList.contains('cursor-pointer')

            if (isClickable) {
                setIsHovering(true)
                animate(ring, {
                    scale: 1.8,
                    borderColor: '#a855f7',
                    backgroundColor: 'rgba(168, 85, 247, 0.1)',
                    duration: 300,
                    easing: 'easeOutQuad'
                })
            } else {
                setIsHovering(false)
                animate(ring, {
                    scale: 1,
                    borderColor: '#64748b',
                    backgroundColor: 'transparent',
                    duration: 300,
                    easing: 'easeOutQuad'
                })
            }
        }

        window.addEventListener('mousemove', moveCursor)
        window.addEventListener('mousedown', handleMouseDown)
        window.addEventListener('mouseup', handleMouseUp)
        window.addEventListener('mouseover', handleMouseOver)

        return () => {
            window.removeEventListener('mousemove', moveCursor)
            window.removeEventListener('mousedown', handleMouseDown)
            window.removeEventListener('mouseup', handleMouseUp)
            window.removeEventListener('mouseover', handleMouseOver)
        }
    }, [isVisible])

    return (
        <div className={`pointer-events-none fixed inset-0 z-[9999] mix-blend-difference transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'} hidden lg:block`}>
            {/* The lagging ring */}
            <div
                ref={ringRef}
                className="absolute -left-4 -top-4 h-8 w-8 rounded-full border border-slate-500 will-change-transform"
            />
            {/* The instant dot */}
            <div
                ref={dotRef}
                className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-white will-change-transform"
            />
        </div>
    )
}

export default Cursor
