import { useState } from 'react'
import { About } from '../sections/About.tsx'
import { Approach } from '../sections/Approach.tsx'
import { Contact } from '../sections/Contact.tsx'
import { Hero } from '../sections/Hero.tsx'
import { Introduction } from '../sections/Introduction.tsx'
import { Lessons } from '../sections/Lessons.tsx'
import { ScoreBand } from '../sections/ScoreBand.tsx'

export function HomePage() {
  const [interest, setInterest] = useState('not-sure')

  function inquire(lessonId: string) {
    setInterest(lessonId)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('contact')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
    window.setTimeout(
      () => {
        document.getElementById('lesson-interest')?.focus()
      },
      reduceMotion ? 0 : 450,
    )
  }

  return (
    <>
      <Hero />
      <Introduction />
      <ScoreBand />
      <Lessons onInquire={inquire} />
      <Approach />
      <About />
      <Contact interest={interest} onInterestChange={setInterest} />
    </>
  )
}
