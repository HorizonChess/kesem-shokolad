import { useEffect, useState } from 'react'

// The id of the section crossing the middle of the screen
export function useActiveSection() {
    const [activeId, setActiveId] = useState('')

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            const entry = entries.find(entry => entry.isIntersecting)
            if (entry) setActiveId(entry.target.id)
        }, { rootMargin: '-45% 0px -54% 0px' })
        document.querySelectorAll('.home-page > .section').forEach(section => observer.observe(section))
        return () => observer.disconnect()
    }, [])

    return activeId
}
