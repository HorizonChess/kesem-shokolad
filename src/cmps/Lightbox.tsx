import { useRef, type KeyboardEvent, type MouseEvent, type ReactNode, type TouchEvent } from 'react'

import { useDialog } from '../customHooks/useDialog'
import { Arrow } from './Arrow'

type Props = { slides: ReactNode[], activeIdx: number | null, setActiveIdx: (idx: number | null) => void }

export function Lightbox({ slides, activeIdx, setActiveIdx }: Props) {
    const ref = useDialog(activeIdx !== null)
    const touchStart = useRef({ x: 0, y: 0 })

    function onStep(diff: number) {
        if (activeIdx === null) return
        setActiveIdx((activeIdx + diff + slides.length) % slides.length)
    }

    function handleKey(ev: KeyboardEvent) {
        if (ev.key === 'ArrowLeft') onStep(1)
        if (ev.key === 'ArrowRight') onStep(-1)
    }

    function handleClick(ev: MouseEvent) {
        if (ev.target === ev.currentTarget) setActiveIdx(null)
    }

    function handleTouchStart(ev: TouchEvent) {
        touchStart.current = { x: ev.touches[0].clientX, y: ev.touches[0].clientY }
    }

    function handleTouchEnd(ev: TouchEvent) {
        const dx = ev.changedTouches[0].clientX - touchStart.current.x
        const dy = ev.changedTouches[0].clientY - touchStart.current.y
        // right-to-left: dragging to the right brings the next slide
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) onStep(dx > 0 ? 1 : -1)
    }

    return (
        <dialog className="lightbox" ref={ref} onClose={() => setActiveIdx(null)} onKeyDown={handleKey}
            onClick={handleClick} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            {activeIdx !== null && <div className="slide" key={activeIdx}>{slides[activeIdx]}</div>}
            <div className="controls">
                <button onClick={() => onStep(-1)} aria-label="הקודם"><Arrow dir="right" /></button>
                {activeIdx !== null && <span dir="ltr">{activeIdx + 1} / {slides.length}</span>}
                <button onClick={() => onStep(1)} aria-label="הבא"><Arrow dir="left" /></button>
            </div>
            <button className="close" onClick={() => setActiveIdx(null)} aria-label="סגירה">✕</button>
        </dialog>
    )
}
