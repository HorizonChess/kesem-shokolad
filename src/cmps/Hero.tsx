import { hero } from '../data/content'
import { FairyLogo } from './FairyLogo'
import { Slideshow } from './Slideshow'

export function Hero({ onBuy }: { onBuy: () => void }) {
    return (
        <section className="hero section dark">
            <div className="hero-logo"><FairyLogo isAnimated /></div>

            <div className="hero-grid">
                <div className="hero-text">
                    <h1>{hero.title}</h1>
                    <p className="lead">{hero.lead}</p>
                    <ul>
                        {hero.questions.map(question => <li key={question}>{question}</li>)}
                    </ul>
                    <button className="btn big" onClick={onBuy}>{hero.cta}</button>
                </div>
                <Slideshow images={hero.slides.map(id => `hero-${id}`)} />
            </div>
        </section>
    )
}
