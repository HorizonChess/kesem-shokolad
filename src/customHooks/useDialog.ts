import { useEffect, useRef } from 'react'

// Drives a native <dialog>, which brings focus trapping and Escape with it
export function useDialog(isOpen: boolean) {
    const ref = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = ref.current!
        if (isOpen && !dialog.open) dialog.showModal()
        if (!isOpen && dialog.open) dialog.close()
    }, [isOpen])

    return ref
}
