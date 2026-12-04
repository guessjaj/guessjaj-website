export type NavigationItem = {
  href: string
  id: string
  label: string
}

export type LessonCategory = {
  id: string
  title: string
  summary: string
  level: string
  objectives: string[]
}

export type ApproachTheme = {
  title: string
  body: string
}

export type SocialLink = {
  label: string
  href: string | null
}

export type SourceLink = {
  label: string
  href: string
}

export type Choice = {
  value: string
  label: string
}
