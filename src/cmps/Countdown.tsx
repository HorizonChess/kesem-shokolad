import { useEffect, useState } from 'react'

import { countdownEndsAt } from '../data/content'

export function Countdown() {
    const [now, setNow] = useState(Date.now)
    const msLeft = countdownEndsAt ? new Date(countdownEndsAt).getTime() - now : 0

    useEffect(() => {
        if (!countdownEndsAt) return
        const intervalId = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(intervalId)
    }, [])

    if (msLeft <= 0) return null
    const secs = Math.floor(msLeft / 1000)
    const parts = [
        ['ימים', Math.floor(secs / 86400)],
        ['שעות', Math.floor(secs / 3600) % 24],
        ['דקות', Math.floor(secs / 60) % 60],
        ['שניות', secs % 60],
    ] as const

    return (
        <ul className="countdown">
            {parts.map(([label, value]) => (
                <li key={label}><strong>{String(value).padStart(2, '0')}</strong>{label}</li>
            ))}
        </ul>
    )
}
