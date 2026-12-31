import { useEffect, useRef } from 'react'

import { navItems } from '../data/content'

// One line that slides to the active link, instead of a line per link that turns on and off
export function SectionNav({ activeId }: { activeId: string }) {
    const navRef = useRef<HTMLElement>(null)
    const lineRef = useRef<HTMLSpanElement>(null)

    useEffect(() => {
        const nav = navRef.current!
        const line = lineRef.current!

        function onPlace() {
            const link = nav.querySelector<HTMLElement>('.active')
            line.classList.toggle('shown', !!link)
            if (!link) return
            line.style.setProperty('--x', `${link.offsetLeft}px`)
            line.style.setProperty('--width', `${link.offsetWidth}`)
        }
        onPlace()
        // the links move when the small logo slides in or the font loads
        const observer = new ResizeObserver(onPlace)
        observer.observe(nav)
        nav.querySelectorAll('a').forEach(link => observer.observe(link))
        return () => observer.disconnect()
    }, [activeId])

    return (
        <nav ref={navRef} className="section-nav" aria-label="ניווט בעמוד">
            {navItems.map(({ id, label }) => (
                <a key={id} href={`#${id}`} className={id === activeId ? 'active' : ''} aria-current={id === activeId || undefined}>{label}</a>
            ))}
            <span ref={lineRef} className="line" />
        </nav>
    )
}
