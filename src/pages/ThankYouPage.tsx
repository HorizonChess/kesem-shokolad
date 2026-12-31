import { Link } from 'react-router'

import { FairyLogo } from '../cmps/FairyLogo'
import { VideoPlayer } from '../cmps/VideoPlayer'
import { thankYou, videos } from '../data/content'

export function ThankYouPage() {
    return (
        <div className="thank-you-page">
            <header className="section dark">
                <Link to="/" className="home-link" aria-label="לדף הבית"><FairyLogo isAnimated /></Link>
                <h1>{thankYou.title}</h1>
                <VideoPlayer youtubeId={videos.thankYou} title={thankYou.title} />
            </header>

            <section className="section cream">
                <h2>{thankYou.joined}</h2>
                {thankYou.text.map(line => <p key={line}>{line}</p>)}

                <h3>{thankYou.moreTitle}</h3>
                <ul className="channels">
                    {thankYou.channels.map(channel => (
                        <li key={channel.href}>
                            <span aria-hidden="true">{channel.icon}</span>
                            <h4>{channel.title}</h4>
                            <p>{channel.text}</p>
                            <a className="btn" href={channel.href} target="_blank" rel="noreferrer">{channel.cta}</a>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
