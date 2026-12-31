import type { KeyboardEvent, MouseEvent } from 'react'

import { useDialog } from '../customHooks/useDialog'
import { img } from '../data/img'
import { Arrow } from './Arrow'

type Props = { images: string[], activeIdx: number | null, setActiveIdx: (idx: number | null) => void }

export function Lightbox({ images, activeIdx, setActiveIdx }: Props) {
    const ref = useDialog(activeIdx !== null)

    function onStep(diff: number) {
        if (activeIdx === null) return
        setActiveIdx((activeIdx + diff + images.length) % images.length)
    }

    function handleKey(ev: KeyboardEvent) {
        if (ev.key === 'ArrowLeft') onStep(1)
        if (ev.key === 'ArrowRight') onStep(-1)
    }

    function handleClick(ev: MouseEvent) {
        if (ev.target === ev.currentTarget) setActiveIdx(null)
    }

    return (
        <dialog className="lightbox" ref={ref} onClose={() => setActiveIdx(null)} onKeyDown={handleKey} onClick={handleClick}>
            {activeIdx !== null && <img key={images[activeIdx]} src={img(images[activeIdx])} alt="" />}
            <div className="controls">
                <button onClick={() => onStep(-1)} aria-label="הקודם"><Arrow dir="right" /></button>
                <button onClick={() => setActiveIdx(null)} aria-label="סגירה">✕</button>
                <button onClick={() => onStep(1)} aria-label="הבא"><Arrow dir="left" /></button>
            </div>
        </dialog>
    )
}
