import { useEffect, useState } from 'react'

// isScrolled: something may be passing under the header, so it needs a background.
// isCtaGone: the hero's buy button left the screen, so the header and buy bar offer one.
// isOfferSeen: the price card's own button is on screen, so the buy bar steps aside.
export function useHeaderState() {
    const [state, setState] = useState({ isScrolled: false, isCtaGone: false, isOfferSeen: false })

    useEffect(() => {
        const header = document.querySelector<HTMLElement>('.app-header')!
        const heroBtn = document.querySelector('.hero .btn')

        const offerBtn = document.querySelector('.offer .btn')

        function onScroll() {
            const isScrolled = window.scrollY > 4
            const isCtaGone = !!heroBtn && heroBtn.getBoundingClientRect().bottom < header.offsetHeight
            const offerRect = offerBtn?.getBoundingClientRect()
            const isOfferSeen = !!offerRect && offerRect.top < window.innerHeight && offerRect.bottom > header.offsetHeight
            setState(prev => prev.isScrolled === isScrolled && prev.isCtaGone === isCtaGone && prev.isOfferSeen === isOfferSeen
                ? prev
                : { isScrolled, isCtaGone, isOfferSeen })
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return state
}
