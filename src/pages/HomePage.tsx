import { useState } from 'react'

import { About } from '../cmps/About'
import { Faq } from '../cmps/Faq'
import { Fit } from '../cmps/Fit'
import { Hero } from '../cmps/Hero'
import { Make } from '../cmps/Make'
import { Offer } from '../cmps/Offer'
import { Testimonials } from '../cmps/Testimonials'
import { VideoModal } from '../cmps/VideoModal'
import { videos } from '../data/content'

// The order follows a buyer's questions: what is it, do I want it, does it work,
// is it for me, who teaches, what do I get, what is still stopping me
export function HomePage({ onBuy }: { onBuy: () => void }) {
    const [playingId, setPlayingId] = useState<string | null>(null)

    return (
        <div className="home-page">
            <Hero onBuy={onBuy} onPlay={() => setPlayingId(videos.intro)} />
            <Make />
            <Testimonials onPlay={setPlayingId} />
            <Fit />
            <About onPlay={() => setPlayingId(videos.intro)} />
            <Offer onBuy={onBuy} />
            <Faq />
            <VideoModal youtubeId={playingId} onClose={() => setPlayingId(null)} />
        </div>
    )
}
