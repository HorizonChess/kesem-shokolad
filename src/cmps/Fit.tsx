import { fit, highlights } from '../data/content'
import { Drip } from './Drip'
import { Reveal } from './Reveal'

export function Fit() {
    return (
        <section id="fit" className="fit section cream">
            <Drip />
            <Reveal>
                <h2>{fit.title}</h2>
                <p>{fit.text}</p>
            </Reveal>
            <Reveal>
                <ul>
                    {highlights.map(highlight => (
                        <li key={highlight}>
                            <img src={`${import.meta.env.BASE_URL}img/fairy.svg`} alt="" />
                            {highlight}
                        </li>
                    ))}
                </ul>
            </Reveal>
        </section>
    )
}
