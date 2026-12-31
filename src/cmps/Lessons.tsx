import { lessons } from '../data/content'
import { img } from '../data/img'
import { Drip } from './Drip'
import { Reveal } from './Reveal'

export function Lessons() {
    return (
        <section className="lessons section cream">
            <Drip />
            <Reveal><h2>{lessons.title}</h2></Reveal>
            <div className="lessons-grid">
                <img src={img('misc-45')} alt="" loading="lazy" />
                <ol>
                    {lessons.items.map(item => <li key={item}><Reveal>{item}</Reveal></li>)}
                </ol>
            </div>
        </section>
    )
}
