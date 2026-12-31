import { hero, prices } from '../data/content'
import { Countdown } from './Countdown'
import { Reveal } from './Reveal'

export function PriceCta({ onBuy }: { onBuy: () => void }) {
    return (
        <section className="price-cta section dark">
            <Reveal>
                <h2>הקורס הדיגיטלי</h2>
                <p className="price">{prices.course} <span>ש"ח</span></p>
                <button className="btn big" onClick={onBuy}>{hero.cta}</button>
                <Countdown />
            </Reveal>
        </section>
    )
}
