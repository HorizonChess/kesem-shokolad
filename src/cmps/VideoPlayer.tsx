import { useState } from 'react'

type Props = { youtubeId: string, title: string, poster?: string }

// Shows only a picture until pressed, so YouTube loads nothing before that
export function VideoPlayer({ youtubeId, title, poster }: Props) {
    const [isPlaying, setIsPlaying] = useState(false)

    return (
        <div className="video-player">
            {isPlaying
                ? <iframe
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
                : <button onClick={() => setIsPlaying(true)} aria-label={`ניגון: ${title}`}>
                    <img src={poster || `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`} alt="" loading="lazy" />
                    <span className="play" />
                </button>}
        </div>
    )
}
