import { useState } from 'react'

import { make } from '../data/content'
import { img } from '../data/img'
import { Drip } from './Drip'
import { Icon, type IconName } from './Icon'
import { Lightbox } from './Lightbox'
import { Reveal } from './Reveal'
import { Strip } from './Strip'

export function Make() {
    const [activeIdx, setActiveIdx] = useState<number | null>(null)
    const images = make.images.map(id => `gallery-${id}`)

    return (
        <section id="make" className="make section cream">
            <Drip />
            <Reveal>
                <h2>{make.title}</h2>
                <ul className="treats">
                    {make.items.map(({ icon, name }) => (
                        <li key={name}>
                            <Icon name={icon as IconName} />
                            {name}
                        </li>
                    ))}
                </ul>
            </Reveal>
            <Reveal>
                <Strip label="תמונות מהקורס">
                    {images.map((name, idx) => (
                        <li key={name}>
                            <button onClick={() => setActiveIdx(idx)} aria-label={`הגדלת תמונה ${idx + 1}`}>
                                <img src={img(name)} alt="" loading="lazy" />
                            </button>
                        </li>
                    ))}
                </Strip>
            </Reveal>
            <Lightbox slides={images.map(name => <img src={img(name)} alt="" />)} activeIdx={activeIdx} setActiveIdx={setActiveIdx} />
        </section>
    )
}
