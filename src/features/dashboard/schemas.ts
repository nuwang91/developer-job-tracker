import z from 'zod'

export const DashboardStatsSchema = z.object({
  totalApplications: z.number(),
  pendingInterviews: z.number(),
  appliedCount: z.number(),
  interviewCount: z.number(),
  offerCount: z.number(),
  rejectedCount: z.number(),
})
