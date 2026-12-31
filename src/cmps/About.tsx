import { about, hero } from '../data/content'
import { img } from '../data/img'
import { Expander } from './Expander'
import { Reveal } from './Reveal'

export function About({ onPlay }: { onPlay: () => void }) {
    return (
        <section id="tal" className="about section white">
            <Reveal className="portrait">
                <img src={img('tal')} alt={about.name} loading="lazy" />
                <button className="btn" onClick={onPlay}><span className="play" />{hero.videoCta}</button>
            </Reveal>
            <Reveal className="about-text">
                <h2>{about.title}</h2>
                {about.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                <Expander title={about.moreLabel}>
                    {about.more.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </Expander>
            </Reveal>
        </section>
    )
}
