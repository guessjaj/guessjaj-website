import { introduction } from '../data/site.ts'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Introduction() {
  return (
    <section className="section section-tight" aria-labelledby="intro-heading">
      <div className="wrap intro-grid">
        <SectionHeading
          eyebrow={introduction.eyebrow}
          title={introduction.title}
          headingId="intro-heading"
        />
        <div className="prose">
          {introduction.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
