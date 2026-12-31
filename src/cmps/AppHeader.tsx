import { useEffect, useState } from 'react'

import { hero } from '../data/content'
import { FairyLogo } from './FairyLogo'

export function AppHeader({ onBuy }: { onBuy: () => void }) {
    const [isShown, setIsShown] = useState(false)

    useEffect(() => {
        function onScroll() {
            setIsShown(window.scrollY > window.innerHeight * .7)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <header className={`app-header ${isShown ? 'shown' : ''}`} inert={!isShown}>
            <button className="home" aria-label="לראש העמוד" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <FairyLogo />
            </button>
            <button className="btn" onClick={onBuy}>{hero.cta}</button>
        </header>
    )
}
