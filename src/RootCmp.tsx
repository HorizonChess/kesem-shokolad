import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'

import { AppFooter } from './cmps/AppFooter'
import { AppHeader } from './cmps/AppHeader'
import { BuyModal } from './cmps/BuyModal'
import { HomePage } from './pages/HomePage'
import { ThankYouPage } from './pages/ThankYouPage'

export function RootCmp() {
    const [isBuyOpen, setIsBuyOpen] = useState(false)
    const { pathname } = useLocation()

    useEffect(() => {
        // a shared link such as /#price should open on that section
        const section = document.getElementById(window.location.hash.slice(1))
        if (!section) {
            window.scrollTo(0, 0)
            return
        }

        // fonts arriving late change the page's height: hold the section in place
        // until the visitor takes over
        const observer = new ResizeObserver(() => section.scrollIntoView({ behavior: 'instant' }))
        const onRelease = () => observer.disconnect()
        const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown']

        observer.observe(document.body)
        inputs.forEach(input => window.addEventListener(input, onRelease, { once: true, passive: true }))
        const timeoutId = setTimeout(onRelease, 4000)
        return () => {
            onRelease()
            clearTimeout(timeoutId)
            inputs.forEach(input => window.removeEventListener(input, onRelease))
        }
    }, [pathname])

    function onBuy() {
        setIsBuyOpen(true)
    }

    return (
        <>
            {pathname === '/' && <AppHeader onBuy={onBuy} />}
            <main>
                <Routes>
                    <Route path="/" element={<HomePage onBuy={onBuy} />} />
                    <Route path="/דף-תודה" element={<ThankYouPage />} />
                    <Route path="*" element={<HomePage onBuy={onBuy} />} />
                </Routes>
            </main>
            <AppFooter />
            <BuyModal isOpen={isBuyOpen} onClose={() => setIsBuyOpen(false)} />
        </>
    )
}
