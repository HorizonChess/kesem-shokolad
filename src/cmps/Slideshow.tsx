import { useEffect, useState } from 'react'

import { img } from '../data/img'

export function Slideshow({ images }: { images: string[] }) {
    const [activeIdx, setActiveIdx] = useState(0)

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const intervalId = setInterval(() => setActiveIdx(idx => (idx + 1) % images.length), 4500)
        return () => clearInterval(intervalId)
    }, [images.length])

    return (
        <div className="slideshow" aria-hidden="true">
            {images.map((name, idx) => (
                <img key={name} src={img(name)} alt="" className={idx === activeIdx ? 'active' : ''} />
            ))}
        </div>
    )
}
