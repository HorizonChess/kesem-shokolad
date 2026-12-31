import type { MouseEvent } from 'react'

import { useDialog } from '../customHooks/useDialog'

export function VideoModal({ youtubeId, onClose }: { youtubeId: string | null, onClose: () => void }) {
    const ref = useDialog(youtubeId !== null)

    function handleClick(ev: MouseEvent) {
        if (ev.target === ev.currentTarget) onClose()
    }

    return (
        <dialog className="lightbox video-modal" ref={ref} onClose={onClose} onClick={handleClick} aria-label="סרטון">
            {youtubeId && <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title="סרטון"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />}
            <div className="controls">
                <button onClick={onClose} aria-label="סגירה">✕</button>
            </div>
        </dialog>
    )
}
