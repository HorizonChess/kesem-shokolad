import { useEffect, useRef } from 'react'

// Adds "shown" once the element scrolls into view
export function useReveal<T extends HTMLElement>() {
    const ref = useRef<T>(null)

    useEffect(() => {
        const el = ref.current!
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return
            el.classList.add('shown')
            observer.disconnect()
        }, { rootMargin: '0px 0px -10% 0px' })
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return ref
}
