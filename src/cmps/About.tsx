import { about, hero, videos } from '../data/content'
import { img } from '../data/img'
import { Expander } from './Expander'
import { Reveal } from './Reveal'
import { VideoPlayer } from './VideoPlayer'

export function About({ onPlay }: { onPlay: () => void }) {
    return (
        <section id="tal" className="about section white">
            <Reveal>
                <VideoPlayer youtubeId={videos.intro} title={`${hero.videoCta}: ${about.name}`} onPlay={onPlay} />
            </Reveal>
            <Reveal className="about-text">
                <header>
                    <img src={img('misc-80')} alt={about.name} loading="lazy" />
                    <h2>{about.title}</h2>
                </header>
                {about.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                <Expander title={about.moreLabel}>
                    {about.more.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </Expander>
            </Reveal>
        </section>
    )
}
