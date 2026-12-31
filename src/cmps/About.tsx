import { about } from '../data/content'
import { img } from '../data/img'
import { Drip } from './Drip'
import { Reveal } from './Reveal'

export function About() {
    return (
        <section className="about section cream">
            <Drip />
            <Reveal className="portrait">
                <img src={img('misc-80')} alt="טל אליעד" loading="lazy" />
            </Reveal>
            <Reveal className="prose">
                <h2>{about.title}</h2>
                {about.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
        </section>
    )
}
