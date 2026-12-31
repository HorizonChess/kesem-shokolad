import { hero, prices } from '../data/content'
import { FairyLogo } from './FairyLogo'
import { Slideshow } from './Slideshow'

export function Hero({ onBuy, onPlay }: { onBuy: () => void, onPlay: () => void }) {
    return (
        <section id="top" className="hero section dark">
            <div className="hero-logo"><FairyLogo isAnimated /></div>

            <div className="hero-grid">
                <div className="hero-text">
                    <h1>{hero.title}</h1>
                    <p className="lead">{hero.lead}</p>
                    <div className="actions">
                        <button className="btn big" onClick={onBuy}>{hero.cta}</button>
                        <button className="btn-play" onClick={onPlay}>{hero.videoCta}</button>
                    </div>
                    <p className="price-note"><strong>{prices.course} ₪</strong> · {hero.priceNote}</p>
                </div>
                <div className="hero-photo">
                    <Slideshow images={hero.slides.map(id => `hero-${id}`)} />
                    <span className="badge">{hero.badge}</span>
                </div>
                <ul>
                    {hero.questions.map(question => <li key={question}>{question}</li>)}
                </ul>
            </div>
        </section>
    )
}
