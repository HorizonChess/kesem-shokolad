import { useEffect, useState } from 'react'

// Every section owns the range between its top and its bottom. The active one is
// the section whose range fills most of the screen, so there is always exactly one.
export function useActiveSection() {
    const [activeId, setActiveId] = useState('')

    useEffect(() => {
        const sections = [...document.querySelectorAll('.home-page > .section')]

        function onMeasure() {
            const visible = sections.map(section => {
                const { top, bottom } = section.getBoundingClientRect()
                return Math.min(bottom, window.innerHeight) - Math.max(top, 0)
            })
            setActiveId(sections[visible.indexOf(Math.max(...visible))].id)
        }
        onMeasure()
        window.addEventListener('scroll', onMeasure, { passive: true })
        window.addEventListener('resize', onMeasure)
        return () => {
            window.removeEventListener('scroll', onMeasure)
            window.removeEventListener('resize', onMeasure)
        }
    }, [])

    return activeId
}
