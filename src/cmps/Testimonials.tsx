import { useRef, useState } from 'react'

import { testimonials } from '../data/content'
import { img } from '../data/img'
import { Lightbox } from './Lightbox'
import { Reveal } from './Reveal'
import { VideoPlayer } from './VideoPlayer'

export function Testimonials() {
    const [chatIdx, setChatIdx] = useState<number | null>(null)
    const stripRef = useRef<HTMLUListElement>(null)
    const chats = testimonials.chats.map(id => `chat-${id}`)

    // In right-to-left pages "next" is towards negative scroll
    function onScroll(dir: 1 | -1) {
        const strip = stripRef.current!
        strip.scrollBy({ left: -dir * strip.clientWidth * .8, behavior: 'smooth' })
    }

    return (
        <section className="testimonials section cream">
            <Reveal><h2>{testimonials.title}</h2></Reveal>

            <Reveal>
                <ul className="video-strip" ref={stripRef}>
                    {testimonials.videos.map(video => (
                        <li key={video.youtubeId}>
                            <VideoPlayer youtubeId={video.youtubeId} title={video.label} poster={img(`video-${video.image}`)} />
                        </li>
                    ))}
                </ul>
                <div className="arrows">
                    <button onClick={() => onScroll(-1)} aria-label="הקודם">→</button>
                    <button onClick={() => onScroll(1)} aria-label="הבא">←</button>
                </div>
            </Reveal>

            <Reveal>
                <ul className="chats">
                    {chats.map((name, idx) => (
                        <li key={name}>
                            <button onClick={() => setChatIdx(idx)} aria-label={`הגדלת המלצה ${idx + 1}`}>
                                <img src={img(name)} alt="המלצה בהודעת וואטסאפ" loading="lazy" />
                            </button>
                        </li>
                    ))}
                </ul>
            </Reveal>

            <Lightbox images={chats} activeIdx={chatIdx} setActiveIdx={setChatIdx} />
        </section>
    )
}
