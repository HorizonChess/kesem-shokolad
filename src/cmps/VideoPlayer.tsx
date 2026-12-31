import { useState } from 'react'

type Props = { youtubeId: string, title: string, onPlay?: () => void }

// Shows only a picture until pressed, so the player loads nothing before that.
// Plays in place unless the parent takes over with onPlay.
export function VideoPlayer({ youtubeId, title, onPlay }: Props) {
    const [isPlaying, setIsPlaying] = useState(false)

    return (
        <div className="video-player">
            {isPlaying
                ? <iframe
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
                : <button onClick={onPlay || (() => setIsPlaying(true))} aria-label={`ניגון: ${title}`}>
                    <img src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`} alt="" loading="lazy" />
                    <span className="play" />
                </button>}
        </div>
    )
}
