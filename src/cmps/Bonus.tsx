import { bonus, hero } from '../data/content'
import { Countdown } from './Countdown'
import { Reveal } from './Reveal'

export function Bonus({ onBuy }: { onBuy: () => void }) {
    return (
        <section className="bonus section cream">
            <Reveal className="card">
                <h2>{bonus.title}</h2>
                <p className="subtitle">{bonus.subtitle}</p>
                <h3>{bonus.listTitle}</h3>
                <ul>
                    {bonus.items.map(item => <li key={item}>{item}</li>)}
                </ul>
                <button className="btn big" onClick={onBuy}>{hero.cta}</button>
                <Countdown />
            </Reveal>
        </section>
    )
}
