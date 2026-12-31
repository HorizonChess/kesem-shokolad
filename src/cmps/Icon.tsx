import { useId } from 'react'

import icons from '../data/icons.json'

export type IconName = keyof typeof icons

// Her drawings, in the logo's pink and gold. They draw themselves when their card appears.
export function Icon({ name }: { name: IconName }) {
    const gradientId = `icon-${useId().replace(/\W/g, '')}`
    const { viewBox, d } = icons[name]

    return (
        <svg className="icon" viewBox={viewBox} aria-hidden="true">
            <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
                <stop className="stop-pink" offset="0" />
                <stop className="stop-gold" offset="1" />
            </linearGradient>
            <path className={name === 'protein' ? 'line' : ''} d={d} pathLength="1"
                fill={`url(#${gradientId})`} stroke={`url(#${gradientId})`} />
        </svg>
    )
}
