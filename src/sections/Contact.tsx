import { contactSection } from '../data/site.ts'
import { InquiryForm } from '../components/InquiryForm.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

type ContactProps = {
  interest: string
  onInterestChange: (value: string) => void
}

export function Contact({ interest, onInterestChange }: ContactProps) {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="wrap contact-grid">
        <div>
          <SectionHeading
            eyebrow={contactSection.eyebrow}
            title={contactSection.title}
            headingId="contact-heading"
          />
          <div className="prose">
            {contactSection.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="inquiry-card">
          <InquiryForm interest={interest} onInterestChange={onInterestChange} />
        </div>
      </div>
    </section>
  )
}
