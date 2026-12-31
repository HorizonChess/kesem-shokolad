import { useEffect, useState } from 'react'

// isScrolled: something may be passing under the header, so it needs a background.
// isCtaGone: the hero's buy button left the screen, so the header and buy bar offer one.
export function useHeaderState() {
    const [state, setState] = useState({ isScrolled: false, isCtaGone: false })

    useEffect(() => {
        const header = document.querySelector<HTMLElement>('.app-header')!
        const heroBtn = document.querySelector('.hero .btn')

        function onScroll() {
            const isScrolled = window.scrollY > 4
            const isCtaGone = !!heroBtn && heroBtn.getBoundingClientRect().bottom < header.offsetHeight
            setState(prev => prev.isScrolled === isScrolled && prev.isCtaGone === isCtaGone ? prev : { isScrolled, isCtaGone })
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return state
}
