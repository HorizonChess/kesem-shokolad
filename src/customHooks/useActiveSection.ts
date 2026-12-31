import { useEffect, useState } from 'react'

import { navItems } from '../data/content'

const TRACKED_IDS = ['top', ...navItems.map(item => item.id)]

// The menu section crossing the middle of the screen. A section without a menu
// link counts as part of the one before it, so the menu always marks a place.
export function useActiveSection() {
    const [activeId, setActiveId] = useState('')

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            const entry = entries.find(entry => entry.isIntersecting)
            if (!entry) return
            let section: Element | null = entry.target
            while (section && !TRACKED_IDS.includes(section.id)) section = section.previousElementSibling
            if (section) setActiveId(section.id)
        }, { rootMargin: '-45% 0px -54% 0px' })
        document.querySelectorAll('.home-page > .section').forEach(section => observer.observe(section))
        return () => observer.disconnect()
    }, [])

    return activeId
}
