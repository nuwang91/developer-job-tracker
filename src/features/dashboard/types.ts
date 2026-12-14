import z from 'zod'

import type { DashboardStatsSchema } from './schemas'

export type DashboardStats = z.infer<typeof DashboardStatsSchema>

type StatType = keyof DashboardStats

export const STATS: { key: StatType; label: string }[] = [
  { key: 'totalApplications', label: 'Total applications' },
  { key: 'appliedCount', label: 'Applied' },
  { key: 'interviewCount', label: 'Interview' },
  { key: 'offerCount', label: 'Offer' },
  { key: 'rejectedCount', label: 'Rejected' },
  { key: 'pendingInterviews', label: 'Upcoming interviews' },
]
