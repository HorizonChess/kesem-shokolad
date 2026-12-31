import { useState } from 'react'

import { testimonials } from '../data/content'
import { img } from '../data/img'
import { Lightbox } from './Lightbox'
import { Reveal } from './Reveal'
import { Strip } from './Strip'

export function Testimonials({ onPlay }: { onPlay: (youtubeId: string) => void }) {
    const [chatIdx, setChatIdx] = useState<number | null>(null)
    const chats = testimonials.chats.map(id => `chat-${id}`)

    return (
        <section id="reviews" className="testimonials section dark">
            <Reveal>
                <h2>{testimonials.title}</h2>
                <Strip label={testimonials.title}>
                    {testimonials.videos.map(({ youtubeId, image, label }) => (
                        <li key={youtubeId}>
                            <button onClick={() => onPlay(youtubeId)} aria-label={`ניגון: ${label}`}>
                                <img src={img(`video-${image}`)} alt="" loading="lazy" />
                                <span className="play" />
                            </button>
                        </li>
                    ))}
                </Strip>
                <Strip label="המלצות מהוואטסאפ">
                    {chats.map((name, idx) => (
                        <li key={name} className="chat">
                            <button onClick={() => setChatIdx(idx)} aria-label={`הגדלת המלצה ${idx + 1}`}>
                                <img src={img(name)} alt="המלצה בהודעת וואטסאפ" loading="lazy" />
                            </button>
                        </li>
                    ))}
                </Strip>
            </Reveal>
            <Lightbox activeIdx={chatIdx} setActiveIdx={setChatIdx} slides={chats.map(name => (
                <img className="chat-full" src={img(name)} alt="המלצה בהודעת וואטסאפ" />
            ))} />
        </section>
    )
}
