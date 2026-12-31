import { useId, type CSSProperties } from 'react'

import logo from '../data/logo.json'

// Where the wand tip and the wing root sit inside the traced artwork
const WAND = { x: 1055, y: 1445 }

export function FairyLogo({ isAnimated = false }: { isAnimated?: boolean }) {
    const gradientId = useId()
    const fill = `url(#${gradientId})`

    return (
        <svg className={`fairy-logo ${isAnimated ? 'animated' : ''}`} viewBox={logo.viewBox} role="img" aria-label="קסם טבעוני ללא גלוטן">
            <defs>
                <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="600" y1="2400" x2="2200" y2="1200">
                    <stop offset="0" className="stop-pink" />
                    <stop offset="1" className="stop-gold" />
                </linearGradient>
            </defs>

            <g className="words">
                {[...logo.words, ...logo.arcs].map((word, idx) => (
                    <path key={idx} d={word.d} fillRule="evenodd" />
                ))}
            </g>

            <g className="leaves" fill={fill}>
                {logo.leaves.map((leaf, idx) => (
                    <path key={idx} d={leaf.d} fillRule="evenodd" style={{
                        '--dx': `${WAND.x - leaf.x}px`,
                        '--dy': `${WAND.y - leaf.y}px`,
                        transformOrigin: `${leaf.x}px ${leaf.y}px`,
                    } as CSSProperties} />
                ))}
            </g>

            <g className="sparks" fill={fill}>
                {logo.sparks.map((spark, idx) => (
                    <path key={idx} d={spark.d} style={{ transformOrigin: `${spark.x}px ${spark.y}px` }} />
                ))}
            </g>

            <g className="fairy" fill={fill}>
                <path className="wing back" d={logo.wing} fillRule="evenodd" />
                <path className="wing" d={logo.wing} fillRule="evenodd" />
                <path d={logo.body} fillRule="evenodd" />
            </g>

            {isAnimated && (
                <g className="magic">
                    {Array.from({ length: 9 }, (_, idx) => <circle key={idx} cx={WAND.x} cy={WAND.y} r="13" />)}
                </g>
            )}
        </svg>
    )
}
