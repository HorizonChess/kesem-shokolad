import { bundle } from '../data/content'
import { Reveal } from './Reveal'

export function Bundle() {
    return (
        <section className="bundle section dark">
            <Reveal><h2>{bundle.title}</h2></Reveal>
            <ul>
                {bundle.items.map(item => (
                    <li key={item.title}>
                        <Reveal>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </Reveal>
                    </li>
                ))}
            </ul>
        </section>
    )
}
