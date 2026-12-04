import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  contact,
  experienceOptions,
  inquiryInterests,
  labelFor,
  studio,
} from '../data/site.ts'

type InquiryFormProps = {
  interest: string
  onInterestChange: (value: string) => void
}

type InquiryErrors = {
  name?: string
  email?: string
  experience?: string
  interest?: string
  message?: string
}

type PreparedInquiry = {
  mode: 'email' | 'copied' | 'manual'
  text: string
}

function buildInquiry(values: {
  name: string
  email: string
  age: string
  experience: string
  interest: string
  message: string
}) {
  return [
    `Piano lesson inquiry for ${studio.studioName}`,
    '',
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Student age: ${values.age || 'Not provided'}`,
    `Previous piano experience: ${labelFor(experienceOptions, values.experience)}`,
    `Lesson interest: ${labelFor(inquiryInterests, values.interest)}`,
    '',
    values.message.trim(),
  ].join('\n')
}

export function InquiryForm({ interest, onInterestChange }: InquiryFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')
  const [experience, setExperience] = useState('')
  const [lessonInterest, setLessonInterest] = useState(interest)
  const [seenInterest, setSeenInterest] = useState(interest)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [prepared, setPrepared] = useState<PreparedInquiry | null>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)

  if (interest !== seenInterest) {
    setSeenInterest(interest)
    setLessonInterest(interest)
  }

  useEffect(() => {
    if (prepared) resultRef.current?.focus()
  }, [prepared])

  function updateInterest(value: string) {
    setLessonInterest(value)
    onInterestChange(value)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: InquiryErrors = {}
    if (!name.trim()) nextErrors.name = 'Please add a name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please add a valid email address.'
    }
    if (!experience) nextErrors.experience = 'Please choose previous experience.'
    if (!lessonInterest) nextErrors.interest = 'Please choose a lesson interest.'
    if (!message.trim()) nextErrors.message = 'Please write a short message.'

    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0] as keyof InquiryErrors | undefined
    const fieldIds: Record<keyof InquiryErrors, string> = {
      name: 'inquiry-name',
      email: 'inquiry-email',
      experience: 'inquiry-experience',
      interest: 'lesson-interest',
      message: 'inquiry-message',
    }
    if (firstInvalid) {
      document.getElementById(fieldIds[firstInvalid])?.focus()
      setPrepared(null)
      return
    }

    const text = buildInquiry({
      name: name.trim(),
      email: email.trim(),
      age: age.trim(),
      experience,
      interest: lessonInterest,
      message,
    })

    if (contact.email) {
      const subject = encodeURIComponent('Piano lesson inquiry')
      const body = encodeURIComponent(text)
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      setPrepared({ mode: 'email', text })
      return
    }

    try {
      await navigator.clipboard.writeText(text)
      setPrepared({ mode: 'copied', text })
    } catch {
      setPrepared({ mode: 'manual', text })
    }
  }

  const resultCopy =
    prepared?.mode === 'email'
      ? {
          title: 'Your email app should open',
          body: `Nothing is sent until you send that email to ${contact.email}. If no app opens, copy the inquiry below.`,
        }
      : prepared?.mode === 'copied'
        ? {
            title: 'Copied. This was not sent.',
            body: 'A studio email is not published yet, so the message stayed on this page. It is on your clipboard. Paste it into an email when you have Narges’s address.',
          }
        : {
            title: 'Not sent. Copy the inquiry below.',
            body: 'A studio email is not published yet, and the browser did not allow copying. Select the text below and keep it until you have her address.',
          }

  return (
    <form className="inquiry-form" noValidate onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="inquiry-name">Student or parent name</label>
        <input
          id="inquiry-name"
          name="name"
          autoComplete="name"
          value={name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
          onChange={(event) => setName(event.target.value)}
        />
        {errors.name ? (
          <p id="inquiry-name-error" className="field-error">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="inquiry-email">Email address</label>
        <input
          id="inquiry-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
          onChange={(event) => setEmail(event.target.value)}
        />
        {errors.email ? (
          <p id="inquiry-email-error" className="field-error">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="inquiry-age">
          Student age <span className="optional">(optional)</span>
        </label>
        <input
          id="inquiry-age"
          name="age"
          inputMode="text"
          maxLength={40}
          value={age}
          onChange={(event) => setAge(event.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="inquiry-experience">Previous piano experience</label>
        <select
          id="inquiry-experience"
          name="experience"
          value={experience}
          aria-invalid={errors.experience ? true : undefined}
          aria-describedby={errors.experience ? 'inquiry-experience-error' : undefined}
          onChange={(event) => setExperience(event.target.value)}
        >
          <option value="">Choose one</option>
          {experienceOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.experience ? (
          <p id="inquiry-experience-error" className="field-error">
            {errors.experience}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="lesson-interest">Lesson interest</label>
        <select
          id="lesson-interest"
          name="interest"
          value={lessonInterest}
          aria-invalid={errors.interest ? true : undefined}
          aria-describedby={errors.interest ? 'inquiry-interest-error' : undefined}
          onChange={(event) => updateInterest(event.target.value)}
        >
          {inquiryInterests.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.interest ? (
          <p id="inquiry-interest-error" className="field-error">
            {errors.interest}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="inquiry-message">Message</label>
        <textarea
          id="inquiry-message"
          name="message"
          rows={6}
          value={message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
          onChange={(event) => setMessage(event.target.value)}
        />
        {errors.message ? (
          <p id="inquiry-message-error" className="field-error">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button type="submit" className="btn btn-full">
        {contact.email ? 'Open email inquiry' : 'Copy inquiry'}
      </button>
      <p className="form-note">
        {contact.email
          ? `This opens an email to ${contact.email}. You still need to send it.`
          : 'No studio email is published yet. Copying does not deliver the message.'}
      </p>

      {prepared ? (
        <div className="inquiry-result" role="status">
          <h3 ref={resultRef} tabIndex={-1}>
            {resultCopy.title}
          </h3>
          <p>{resultCopy.body}</p>
          <label htmlFor="inquiry-prepared">Inquiry text</label>
          <textarea id="inquiry-prepared" readOnly value={prepared.text} rows={10} />
        </div>
      ) : null}
    </form>
  )
}
