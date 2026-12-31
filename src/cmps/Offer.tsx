import { bonus, bundle, hero, prices } from '../data/content'
import { img } from '../data/img'
import { Countdown } from './Countdown'
import { Icon } from './Icon'
import { Reveal } from './Reveal'
import { Strip } from './Strip'

export function Offer({ onBuy }: { onBuy: () => void }) {
    return (
        <section id="price" className="offer section dark">
            <div className="deal">
                <Reveal className="card">
                    <h2>{bundle.name}</h2>
                    <p className="price">{prices.course} <span>ש"ח</span></p>
                    <button className="btn big" onClick={onBuy}>{hero.cta}</button>
                    <Countdown />
                </Reveal>
                <Reveal className="bonus">
                    <Icon name="gift" />
                    <h3>{bonus.title}</h3>
                    <p><strong>{bonus.subtitle}</strong></p>
                    <p>{bonus.listTitle}</p>
                    <ul>{bonus.items.map(item => <li key={item}>{item}</li>)}</ul>
                </Reveal>
            </div>
            <Reveal className="bundle">
                <h2>{bundle.title}</h2>
                <Strip label={bundle.title}>
                    {bundle.items.map(({ image, title, text }) => (
                        <li key={title}>
                            <img src={img(image)} alt="" loading="lazy" />
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </li>
                    ))}
                </Strip>
            </Reveal>
        </section>
    )
}
