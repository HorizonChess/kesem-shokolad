import { useActiveSection } from '../customHooks/useActiveSection'
import { useHeaderState } from '../customHooks/useHeaderState'
import { hero, prices } from '../data/content'
import { FairyLogo } from './FairyLogo'
import { SectionNav } from './SectionNav'

export function AppHeader({ onBuy }: { onBuy: () => void }) {
    const activeId = useActiveSection()
    const { isScrolled, isCtaGone, isOfferSeen } = useHeaderState()
    const isBarShown = isCtaGone && !isOfferSeen

    return (
        <>
            <header className={`app-header ${isScrolled ? 'solid' : ''} ${isCtaGone ? 'full' : ''}`}>
                <a href="#top" className="home" aria-label="לראש העמוד" inert={!isCtaGone}><FairyLogo /></a>
                <SectionNav activeId={activeId} />
                <button className="btn" onClick={onBuy} inert={!isCtaGone}>{hero.cta}</button>
            </header>

            {/* phones only; steps aside where the offer has its own button */}
            <div className={`buy-bar ${isBarShown ? 'shown' : ''}`} inert={!isBarShown}>
                <strong>{prices.course} ₪</strong>
                <button className="btn" onClick={onBuy}>{hero.cta}</button>
            </div>
        </>
    )
}
