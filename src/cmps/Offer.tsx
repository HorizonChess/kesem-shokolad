import { bonus, bundle, hero, prices } from '../data/content'
import { Countdown } from './Countdown'
import { Expander } from './Expander'
import { Reveal } from './Reveal'

export function Offer({ onBuy }: { onBuy: () => void }) {
    return (
        <section id="price" className="offer section dark">
            <Reveal className="card">
                <h2>{bundle.name}</h2>
                <p className="price">{prices.course} <span>ש"ח</span></p>
                <button className="btn big" onClick={onBuy}>{hero.cta}</button>
                <Countdown />
            </Reveal>
            <Reveal className="included">
                <h3>{bundle.title}</h3>
                {bundle.items.map(item => (
                    <Expander key={item.title} title={item.title} group="offer"><p>{item.text}</p></Expander>
                ))}
                <div className="bonus">
                    <Expander title={bonus.title} group="offer">
                        <p><strong>{bonus.subtitle}</strong></p>
                        <p>{bonus.listTitle}</p>
                        <ul>{bonus.items.map(item => <li key={item}>{item}</li>)}</ul>
                    </Expander>
                </div>
            </Reveal>
        </section>
    )
}
