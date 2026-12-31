import { useState } from 'react'

import { gallery } from '../data/content'
import { img } from '../data/img'
import { Lightbox } from './Lightbox'
import { Reveal } from './Reveal'

export function Gallery() {
    const [activeIdx, setActiveIdx] = useState<number | null>(null)
    const images = gallery.images.map(id => `gallery-${id}`)

    return (
        <section className="gallery section dark">
            <Reveal><h2>{gallery.title}</h2></Reveal>
            <Reveal>
                <ul>
                    {images.map((name, idx) => (
                        <li key={name}>
                            <button onClick={() => setActiveIdx(idx)} aria-label={`הגדלת תמונה ${idx + 1}`}>
                                <img src={img(name)} alt="" loading="lazy" />
                            </button>
                        </li>
                    ))}
                </ul>
            </Reveal>
            <Lightbox images={images} activeIdx={activeIdx} setActiveIdx={setActiveIdx} />
        </section>
    )
}
