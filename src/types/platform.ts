/**
 * Phase 2+ data shapes for the studio platform.
 * These types are documentation for a future backend. They are not connected
 * to authentication, storage, or payments in the public website.
 *
 * Never add card numbers, bank details, or provider secrets to these records.
 * Payments should store only a provider reference, amount, and status.
 */

export type UserRole = 'teacher' | 'student' | 'guardian'

export type EnrollmentStatus = 'inquiry' | 'active' | 'paused' | 'inactive'

export type LessonStatus = 'scheduled' | 'completed' | 'canceled'

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export type Profile = {
  id: string
  role: UserRole
  displayName: string
  email: string
}

export type StudentRecord = {
  id: string
  profileId: string
  guardianProfileIds: string[]
  enrollmentStatus: EnrollmentStatus
  levelNote: string
  contactEmail: string
  contactPhone: string | null
}

export type LessonRecord = {
  id: string
  studentId: string
  teacherId: string
  startsAt: string
  endsAt: string
  status: LessonStatus
  locationNote: string
}

export type LessonFeedback = {
  id: string
  lessonId: string
  /** Visible only to the teacher. */
  privateNote: string
  /** Safe to show the student and linked guardians. */
  sharedFeedback: string
  practice: string[]
  pieces: string[]
  goals: string[]
}

export type PaymentRecord = {
  id: string
  studentId: string
  provider: 'stripe'
  /** Checkout or invoice id from the payment provider. Not card data. */
  providerRef: string
  amountCents: number
  currency: 'usd'
  status: PaymentStatus
  description: string
}
