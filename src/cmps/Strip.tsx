import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

import { Arrow } from './Arrow'

// A row that swipes sideways, with arrows that switch off at each end
export function Strip({ children, label }: { children: ReactNode, label: string }) {
    const ref = useRef<HTMLUListElement>(null)
    const [edges, setEdges] = useState({ isStart: true, isEnd: false })

    // before the first paint: hiding unneeded arrows later would move the page
    useLayoutEffect(() => {
        const strip = ref.current!
        function onMeasure() {
            // right-to-left pages scroll towards negative values
            const scrolled = Math.abs(strip.scrollLeft)
            setEdges({ isStart: scrolled < 8, isEnd: scrolled + strip.clientWidth > strip.scrollWidth - 8 })
        }
        onMeasure()
        const observer = new ResizeObserver(onMeasure)
        observer.observe(strip)
        strip.addEventListener('scroll', onMeasure, { passive: true })
        return () => {
            observer.disconnect()
            strip.removeEventListener('scroll', onMeasure)
        }
    }, [])

    function onStep(dir: 1 | -1) {
        const strip = ref.current!
        strip.scrollBy({ left: -dir * strip.clientWidth * .8, behavior: 'smooth' })
    }

    return (
        <div className="strip" role="group" aria-label={label}>
            <ul ref={ref}>{children}</ul>
            <div className="arrows" hidden={edges.isStart && edges.isEnd}>
                <button onClick={() => onStep(-1)} disabled={edges.isStart} aria-label="הקודם"><Arrow dir="right" /></button>
                <button onClick={() => onStep(1)} disabled={edges.isEnd} aria-label="הבא"><Arrow dir="left" /></button>
            </div>
        </div>
    )
}
