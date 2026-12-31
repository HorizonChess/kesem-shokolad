import { links } from '../data/content'
import { Icon } from './Icon'

export function AppFooter() {
    return (
        <footer className="app-footer section dark">
            <p>יש לך שאלה? ניתן לפנות ל:</p>
            <a href={`tel:${links.phone}`} dir="ltr"><Icon name="phone" />{links.phone}</a>
        </footer>
    )
}
