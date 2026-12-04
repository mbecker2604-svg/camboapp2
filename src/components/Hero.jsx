import { useEffect, useRef } from 'react'
import Icon from './Icon.jsx'
import { launchOffer } from '../content.js'
import { offerOpen } from './Sections.jsx'
import { href, asset } from '../router.js'

// V2: großes Foto (Bergwald im Morgenlicht) statt gezeichneter Bergkette.
// Leichter Parallax beim Scrollen, Text links auf dunklem Verlauf.
export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => el.style.setProperty('--sy', String(Math.min(window.scrollY, 900))))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="v2-hero" ref={ref} id="top">
      <div className="v2-hero-photo v2-photo-dark" style={{ backgroundImage: `url(${asset('/images/forest.webp')})` }} aria-hidden="true" />
      <div className="v2-hero-photo v2-photo-light" style={{ backgroundImage: `url(${asset('/images/allgaeu-sonnenaufgang.webp')})` }} aria-hidden="true" />
      <div className="v2-hero-shade" aria-hidden="true" />

      <div className="container v2-hero-content">
        {offerOpen() && (
          <a href={href('/#startangebot')} className="hero-pill hero-in" style={{ animationDelay: '.05s' }}>
            <span>Neu</span> Startangebot: {launchOffer.discount} % für die ersten {launchOffer.total} Kunden
            <Icon name="arrow" size={15} />
          </a>
        )}
        <p className="v2-kicker hero-in" style={{ animationDelay: '.1s' }}>
          <span className="v2-dot" /> Regional verwurzelt / digital voraus
        </p>
        <h1 className="v2-title hero-in" style={{ animationDelay: '.25s' }}>
          Große Ideen.
          <br />
          <em>
            Für kleine
            <br />
            Unternehmen.
          </em>
        </h1>
        <p className="v2-lead hero-in" style={{ animationDelay: '.4s' }}>
          Websites, Apps und KI-Beratung für Selbstständige und kleine Unternehmen. Persönlich entwickelt im Allgäu, zu
          fairen Festpreisen. Die fertige Website gibt es schon ab 299 €.
        </p>
        <div className="hero-actions hero-in" style={{ animationDelay: '.55s' }}>
          <a className="btn" href={href('/#kontakt')}>
            Projekt besprechen <span aria-hidden="true">↗</span>
          </a>
          <a className="btn btn-ghost v2-outline" href={href('/#beispiele')}>
            Beispiele entdecken <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className="v2-coords" aria-hidden="true">
        KEMPTEN · ALLGÄU / DE
        <br />
        47.73° N · 10.31° E
      </div>
      <a href={href('/#leistungen')} className="scroll-hint" aria-label="Weiter nach unten">
        <span />
      </a>
    </section>
  )
}
