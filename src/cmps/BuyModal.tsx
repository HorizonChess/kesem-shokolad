import type { MouseEvent } from 'react'

import { useDialog } from '../customHooks/useDialog'
import { buyModal, links, prices } from '../data/content'
import { img } from '../data/img'

export function BuyModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const ref = useDialog(isOpen)

    function handleClick(ev: MouseEvent) {
        if (ev.target === ev.currentTarget) onClose()
    }

    return (
        <dialog className="buy-modal" ref={ref} onClose={onClose} onClick={handleClick}>
            <div className="content">
                <button className="close" onClick={onClose} aria-label="סגירה">✕</button>
                <h2>{buyModal.title}</h2>
                <p className="subtitle">{buyModal.subtitle}</p>
                <img src={img('misc-17')} alt="ספר המתכונים" />
                <ul>
                    {buyModal.items.map(item => <li key={item}>{item}</li>)}
                </ul>
                <div className="actions">
                    <a className="btn" href={links.buyCourseWithBook}>
                        {buyModal.withBook} <strong>{prices.courseWithBook} ₪</strong>
                    </a>
                    <a className="btn btn-outline" href={links.buyCourse}>
                        {buyModal.courseOnly} <strong>{prices.course} ₪</strong>
                    </a>
                </div>
            </div>
        </dialog>
    )
}
