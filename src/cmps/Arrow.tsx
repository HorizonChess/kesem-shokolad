// Drawn rather than typed, because phone fonts place the arrow characters unevenly
export function Arrow({ dir }: { dir: 'right' | 'left' }) {
    return (
        <svg className={`arrow ${dir}`} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    )
}
