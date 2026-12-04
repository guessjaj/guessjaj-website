import keysPhoto from '../assets/photos/keys.jpg'
import { hero, photographs, studio } from '../data/site.ts'

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero-title">
            <span>{studio.name.split(' ')[0]}</span>
            <span>{studio.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="tagline">{studio.tagline}</p>
          <p className="lede">{hero.lede}</p>
          <div className="hero-actions">
            <a className="btn" href="#lessons">
              Explore Lessons
            </a>
            <a className="btn btn-secondary" href="#contact">
              Contact Narges
            </a>
          </div>
          <p className="hero-note">{hero.note}</p>
        </div>

        <figure className="hero-media">
          <div className="hero-frame">
            <img
              src={keysPhoto}
              alt={photographs.hero.alt}
              width={1100}
              height={900}
              fetchPriority="high"
            />
          </div>
          <figcaption>At the keyboard · not a portrait</figcaption>
        </figure>
      </div>
    </section>
  )
}
