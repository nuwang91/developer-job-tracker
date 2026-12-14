// The stats are calculated in the browser from jobs that have already been checked,
// so no outside data enters there. Validation belongs only where outside data arrives
export interface DashboardStats {
  totalApplications: number
  pendingInterviews: number
  appliedCount: number
  interviewCount: number
  offerCount: number
  rejectedCount: number
}

type StatType = keyof DashboardStats

export const STATS: { key: StatType; label: string }[] = [
  { key: 'totalApplications', label: 'Total applications' },
  { key: 'appliedCount', label: 'Applied' },
  { key: 'interviewCount', label: 'Interview' },
  { key: 'offerCount', label: 'Offer' },
  { key: 'rejectedCount', label: 'Rejected' },
  { key: 'pendingInterviews', label: 'Upcoming interviews' },
]
