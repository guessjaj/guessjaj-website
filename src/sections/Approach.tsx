import { approach, approachIntro } from '../data/site.ts'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Approach() {
  return (
    <section className="section approach" id="approach" aria-labelledby="approach-heading">
      <div className="wrap">
        <SectionHeading
          eyebrow={approachIntro.eyebrow}
          title={approachIntro.title}
          intro={approachIntro.intro}
          headingId="approach-heading"
          tone="dark"
        />
        <ol className="approach-list">
          {approach.map((theme, index) => (
            <li key={theme.title}>
              <span className="approach-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{theme.title}</h3>
              <p>{theme.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
