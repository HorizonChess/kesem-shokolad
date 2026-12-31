import { intro, videos } from '../data/content'
import { Drip } from './Drip'
import { Reveal } from './Reveal'
import { VideoPlayer } from './VideoPlayer'

export function Intro() {
    return (
        <section className="intro section cream">
            <Drip />
            <Reveal>
                <h2>{intro.title}</h2>
                <p>{intro.text}</p>
            </Reveal>
            <Reveal>
                <VideoPlayer youtubeId={videos.intro} title={intro.title} />
            </Reveal>
        </section>
    )
}
