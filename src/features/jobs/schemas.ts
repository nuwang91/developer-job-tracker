import { z } from 'zod'
import { APPLICATION_STATUSES } from './types'

export const InterviewSchema = z.object({
  id: z.string(),
  date: z.iso.datetime(),
  done: z.boolean(),
})
export const JobSchema = z.object({
  id: z.string(),
  company: z.string(),
  role: z.string(),
  status: z.enum(APPLICATION_STATUSES), // your `as const` array stays and feeds the enum
  notes: z.string().optional(),
  createdAt: z.iso.datetime(),
  interviews: z.array(InterviewSchema),
})

export const JobInputSchema = JobSchema.pick({
  company: true,
  role: true,
  status: true,
  notes: true,
}).extend({
  company: z.string().trim().min(1, 'Company is required').max(100, 'Max 100 characters'),
  role: z.string().trim().min(1, 'Role is required').max(150, 'Max 150 characters'),
  notes: z.string().trim().max(2000, 'Max 2000 characters').optional(),
})
export type JobInput = z.infer<typeof JobInputSchema>
