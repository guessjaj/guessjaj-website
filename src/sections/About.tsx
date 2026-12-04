import { about, biographySources, detailsToConfirm } from '../data/site.ts'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="wrap">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} headingId="about-heading" />
        <div className="about-grid">
          <div className="prose">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <blockquote>
              <p>{about.teachingNote}</p>
            </blockquote>
            <p className="source-line">
              {'Sources: '}
              {biographySources.map((source, index) => (
                <span key={source.href}>{index > 0 ? ', ' : null}<a href={source.href} rel="noreferrer">{source.label}</a></span>
              ))}
              {'.'}
            </p>
          </div>

          <aside className="confirm-panel" aria-labelledby="confirm-heading">
            <p className="kicker" id="confirm-heading">
              To confirm with Narges
            </p>
            <p>
              These items are blank on purpose. They are not hidden details, and they should not be
              filled in until she approves them.
            </p>
            <ul>
              {detailsToConfirm.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
