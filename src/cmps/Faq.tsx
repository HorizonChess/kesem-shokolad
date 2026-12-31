import { faq } from '../data/content'
import { Drip } from './Drip'
import { Expander } from './Expander'
import { Reveal } from './Reveal'

export function Faq() {
    return (
        <section id="faq" className="faq section cream">
            <Drip />
            <Reveal>
                <h2>{faq.title}</h2>
                {faq.items.map(item => (
                    <Expander key={item.question} title={item.question} group="faq"><p>{item.answer}</p></Expander>
                ))}
            </Reveal>
        </section>
    )
}
