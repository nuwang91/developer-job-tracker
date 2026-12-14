import type z from 'zod'
import type { JobSchema, InterviewSchema, JobInputSchema } from './schemas'

// Keep the exact values and make the array readonly
export const APPLICATION_STATUSES = ['applied', 'interview', 'offer', 'rejected'] as const

export const ALL = 'all'

// Get the TypeScript type of the array & Get the union of all element types
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number]

export const STATUS_FILTER_OPTIONS = [ALL, ...APPLICATION_STATUSES] as const

// Union of all application statuses and the "all" option
export type StatusFilter = (typeof STATUS_FILTER_OPTIONS)[number]

export const isValidStatus = (value: unknown): value is StatusFilter => {
  return STATUS_FILTER_OPTIONS.includes(value as StatusFilter)
}

export type JobApplication = z.infer<typeof JobSchema>
export type Interview = z.infer<typeof InterviewSchema>

export type JobInput = z.infer<typeof JobInputSchema>

export type InterviewInput = Pick<Interview, 'date'>
export type InterviewUpdate = Pick<Interview, 'done'>
