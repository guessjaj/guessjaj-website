import { lessons, lessonsIntro } from '../data/site.ts'
import { SectionHeading } from '../components/SectionHeading.tsx'

type LessonsProps = {
  onInquire: (lessonId: string) => void
}

export function Lessons({ onInquire }: LessonsProps) {
  return (
    <section className="section" id="lessons" aria-labelledby="lessons-heading">
      <div className="wrap">
        <SectionHeading
          eyebrow={lessonsIntro.eyebrow}
          title={lessonsIntro.title}
          intro={lessonsIntro.intro}
          headingId="lessons-heading"
        />
        <div className="lesson-grid">
          {lessons.map((lesson) => (
            <article className="lesson-card" key={lesson.id}>
              <p className="kicker">Proposed path</p>
              <h3>{lesson.title}</h3>
              <p>{lesson.summary}</p>
              <p className="lesson-level">
                <span>Intended level</span>
                {lesson.level}
              </p>
              <h4>Learning objectives</h4>
              <ul>
                {lesson.objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ul>
              <button type="button" className="text-button" onClick={() => onInquire(lesson.id)}>
                Inquire about this path
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
