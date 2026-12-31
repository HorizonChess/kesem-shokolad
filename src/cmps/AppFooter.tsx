import { links } from '../data/content'

export function AppFooter() {
    return (
        <footer className="app-footer section dark">
            <p>יש לך שאלה? ניתן לפנות ל:</p>
            <a href={`tel:${links.phone}`} dir="ltr">{links.phone}</a>
        </footer>
    )
}
