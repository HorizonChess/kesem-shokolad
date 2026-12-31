import type { ReactNode } from 'react'

type Props = { title: string, children: ReactNode, group?: string }

// Expanders that share a group close each other
export function Expander({ title, children, group }: Props) {
    return (
        <details className="expander" name={group}>
            <summary>{title}</summary>
            <div>{children}</div>
        </details>
    )
}
