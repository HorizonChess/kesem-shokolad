import { useActiveSection } from '../customHooks/useActiveSection'
import { hero, navItems, prices } from '../data/content'
import { FairyLogo } from './FairyLogo'

export function AppHeader({ onBuy }: { onBuy: () => void }) {
    const activeId = useActiveSection()
    const isPastHero = activeId !== '' && activeId !== 'top'

    return (
        <>
            <header className={`app-header ${isPastHero ? 'solid' : ''}`}>
                <a href="#top" className="home" aria-label="לראש העמוד" inert={!isPastHero}><FairyLogo /></a>
                <nav aria-label="ניווט בעמוד">
                    {navItems.map(({ id, label }) => (
                        <a key={id} href={`#${id}`} className={id === activeId ? 'active' : ''}>{label}</a>
                    ))}
                </nav>
                <button className="btn" onClick={onBuy} inert={!isPastHero}>{hero.cta}</button>
            </header>

            {/* phones only; steps aside where the offer has its own button */}
            <div className={`buy-bar ${isPastHero && activeId !== 'price' ? 'shown' : ''}`} inert={!isPastHero || activeId === 'price'}>
                <strong>{prices.course} ₪</strong>
                <button className="btn" onClick={onBuy}>{hero.cta}</button>
            </div>
        </>
    )
}
