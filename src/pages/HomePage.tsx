import { About } from '../cmps/About'
import { Bonus } from '../cmps/Bonus'
import { Bundle } from '../cmps/Bundle'
import { Gallery } from '../cmps/Gallery'
import { Hero } from '../cmps/Hero'
import { Intro } from '../cmps/Intro'
import { Lessons } from '../cmps/Lessons'
import { PriceCta } from '../cmps/PriceCta'
import { Story } from '../cmps/Story'
import { Testimonials } from '../cmps/Testimonials'

export function HomePage({ onBuy }: { onBuy: () => void }) {
    return (
        <div className="home-page">
            <Hero onBuy={onBuy} />
            <Intro />
            <Bonus onBuy={onBuy} />
            <Testimonials />
            <Gallery />
            <Lessons />
            <PriceCta onBuy={onBuy} />
            <Story />
            <Bundle />
            <About />
            <PriceCta onBuy={onBuy} />
        </div>
    )
}
