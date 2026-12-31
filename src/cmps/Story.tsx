import { highlights, story } from '../data/content'
import { Drip } from './Drip'
import { Reveal } from './Reveal'

export function Story() {
    return (
        <section className="story section cream">
            <Drip />
            <Reveal className="prose">
                <h2>{story.title}</h2>
                {story.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
            <Reveal className="prose">
                <h2>{story.fitTitle}</h2>
                {story.fitParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
            <Reveal>
                <ul className="highlights">
                    {highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                </ul>
            </Reveal>
        </section>
    )
}
