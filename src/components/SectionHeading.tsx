type SectionHeadingProps = {
  eyebrow: string
  title: string
  intro?: string
  headingId: string
  tone?: 'light' | 'dark'
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  headingId,
  tone = 'light',
}: SectionHeadingProps) {
  return (
    <header className={tone === 'dark' ? 'section-heading on-dark' : 'section-heading'}>
      <p className="kicker">{eyebrow}</p>
      <h2 id={headingId}>{title}</h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </header>
  )
}
