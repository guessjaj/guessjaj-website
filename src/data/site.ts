import type {
  ApproachTheme,
  Choice,
  LessonCategory,
  NavigationItem,
  SocialLink,
  SourceLink,
} from '../types/content.ts'

/**
 * Editable studio content.
 * Change copy here. Leave nulls in place until Narges confirms the detail.
 * Do not add prices, policies, testimonials, degrees, or awards that she has
 * not verified.
 */

export const studio = {
  name: 'Narges Jajarmi',
  studioName: 'Narges Jajarmi Piano Studio',
  tagline: 'Learn. Practice. Express.',
  domain: 'guessjaj.com',
  url: 'https://guessjaj.com/',
  city: 'San Jose',
  region: 'San Francisco Bay Area',
}

export const contact = {
  email: null as string | null,
  phone: null as string | null,
  streetAddress: null as string | null,
}

export const navigation: NavigationItem[] = [
  { href: '#lessons', id: 'lessons', label: 'Lessons' },
  { href: '#approach', id: 'approach', label: 'Approach' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#contact', id: 'contact', label: 'Contact' },
]

export const hero = {
  eyebrow: 'Piano Studio · San Jose',
  lede: 'Personalized piano lessons designed to help students develop musical skills, confidence, and a lifelong appreciation for music.',
  note: 'Lesson format, ages, and availability are confirmed with Narges. They are not listed until she approves them.',
}

export const introduction = {
  eyebrow: 'The studio',
  title: 'A personal way to learn the piano',
  paragraphs: [
    'Lessons are shaped around the student who is playing: steadier hands, clearer reading, a more confident sound, and a habit of making music that can last beyond any single piece.',
    'Parents and students are welcome to ask questions. This site introduces Narges and the kind of study a lesson can hold. It does not publish a price list or a fixed schedule.',
  ],
}

export const lessonsIntro = {
  eyebrow: 'Study',
  title: 'Lesson paths to talk about',
  intro:
    'These paths are proposed starting points, not a confirmed catalog. Narges has not published which of them she is offering right now. Nothing here is a price, a lesson length, or an open time slot. Ask about the path that sounds closest, or say you are not sure yet.',
}

export const lessons: LessonCategory[] = [
  {
    id: 'beginner',
    title: 'Beginner piano lessons',
    summary:
      'For someone who is new to the piano, or returning after a long time away, and wants a patient start.',
    level: 'New to piano, or starting again.',
    objectives: [
      'Getting comfortable at the keyboard',
      'Reading simple notes and rhythms',
      'Playing short pieces with a steady pulse',
    ],
  },
  {
    id: 'children',
    title: "Children's piano lessons",
    summary:
      'A possible focus for younger students. Published biographies mention Narges’s devotion to teaching children. Ages and format still need her confirmation.',
    level: 'Younger students. Exact ages are to be confirmed.',
    objectives: [
      'An encouraging start at the instrument',
      'Listening, simple reading, and a steady pulse',
      'Practice ideas a family can keep up with',
    ],
  },
  {
    id: 'intermediate',
    title: 'Intermediate piano lessons',
    summary:
      'For students who already play and want clearer technique, fuller reading, and more expressive pieces.',
    level: 'Students with some playing experience.',
    objectives: [
      'Clearer coordination between the hands',
      'More secure reading and rhythm',
      'Phrasing that sounds musical, not only correct',
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced piano lessons',
    summary:
      'For students preparing more demanding music and refining interpretation. Repertoire would be chosen together.',
    level: 'Students with substantial prior study.',
    objectives: [
      'Technical control in harder passages',
      'Stylistic awareness in chosen repertoire',
      'A personal sense of tone and expression',
    ],
  },
]

export const approachIntro = {
  eyebrow: 'Teaching',
  title: 'What personalized lessons care about',
  intro:
    'Good teaching meets a student where they are. The ideas below describe the kind of study this studio wants to offer. They are not a fixed syllabus, and they are not a promise of a particular result.',
}

export const approach: ApproachTheme[] = [
  {
    title: 'Strong foundations',
    body: 'Posture, hand shape, and the small habits that make later pieces easier to learn.',
  },
  {
    title: 'Technique',
    body: 'Touch, tone, and coordination, developed gradually instead of being forced.',
  },
  {
    title: 'Music reading',
    body: 'Notes, rhythms, and patterns, so a student can learn music beyond a piece they have memorized.',
  },
  {
    title: 'Rhythm and expression',
    body: 'Pulse, phrasing, and the shape of a line — the part that makes playing sound like music.',
  },
  {
    title: 'Confidence',
    body: 'A calm lesson, where a student can try something, miss, and try it again.',
  },
  {
    title: 'Practice habits',
    body: 'Short, repeatable ways to practice at home, so progress is not left to chance.',
  },
]

export const about = {
  eyebrow: 'Biography',
  title: 'About Narges',
  paragraphs: [
    'Narges Jajarmi is an Iranian-born pianist, composer, and accordionist based in San Jose, in the San Francisco Bay Area. Published biographies say her musical life began at the age of three and later included piano study at the Tehran Music Conservatory.',
    'After she moved to the United States, she continued performing and composing, and she learned the accordion through her own study. Her debut solo piano album, I Wear You and Walk to the Airport (2025), is described publicly as a personal work shaped by exile, memory, and renewal.',
    'She has performed in concerts and plays. YBCA identifies her as a member of Diaspora Arts Connection’s house band, including performances of Let Her Sing at the Blue Shield of California Theater at YBCA. The same published accounts describe her devotion to teaching young children.',
    'This page stops where those public accounts stop. Years of teaching, credentials beyond the study described above, prices, and studio policies are left blank until Narges confirms them.',
  ],
  teachingNote:
    'Published artist biographies describe her devotion to teaching young children and supporting their early musical growth.',
}

export const biographySources: SourceLink[] = [
  {
    label: 'YBCA artist profile',
    href: 'https://ybca.org/artist/narges-jajarmi/',
  },
  {
    label: 'Diaspora Arts Connection biography',
    href: 'https://www.diasporaartsconnection.org/events/narges-martin',
  },
]

export const detailsToConfirm: string[] = [
  'Studio email address',
  'Phone number',
  'Street address, if lessons meet at a studio',
  'Whether lessons are in person, online, or both',
  'Ages and levels she is currently welcoming',
  'Lesson length and how scheduling works',
  'Tuition, packages, and any cancellation policy',
  'A portrait photograph of Narges',
  'Social media links',
]

export const contactSection = {
  eyebrow: 'Inquiries',
  title: 'Ask about lessons',
  paragraphs: [
    'Tell Narges a little about the student and the kind of lessons you are hoping for. She can reply once a studio email is in place.',
    'This form does not save a message on a server, and it will not pretend an inquiry was delivered. If a studio email has been added, the button opens your email app so you can send it yourself. Until then, the button copies the inquiry so you can keep it.',
  ],
}

export const experienceOptions: Choice[] = [
  { value: 'new', label: 'New to piano' },
  { value: 'some', label: 'Some lessons or self-study' },
  { value: 'several', label: 'Several years of study' },
  { value: 'unspecified', label: 'Prefer not to say' },
]

export const inquiryInterests: Choice[] = [
  { value: 'not-sure', label: 'Not sure yet' },
  ...lessons.map((lesson) => ({ value: lesson.id, label: lesson.title })),
  { value: 'other', label: 'Something else' },
]

export const socialLinks: SocialLink[] = [
  { label: 'Instagram', href: null },
  { label: 'YouTube', href: null },
]

export const photographs = {
  hero: {
    alt: 'Warm close view of piano keys and the wooden case of an upright piano, with a pale chair beside the instrument.',
    caption: 'At the keyboard',
    credit: 'Photograph via Unsplash. Not a portrait of Narges.',
  },
  score: {
    alt: 'Open sheet music for Consolation No. 4, photographed on a music stand.',
    caption: 'Music on the stand',
    credit: 'Photograph via Unsplash.',
  },
}

export function labelFor(choices: Choice[], value: string): string {
  return choices.find((choice) => choice.value === value)?.label ?? value
}
