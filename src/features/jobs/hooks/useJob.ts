import { getJob } from '@/features/jobs/api'
import { jobKeys } from '@/features/jobs/queryKeys'
import { queryOptions, useQuery } from '@tanstack/react-query'
import type { JobApplication } from '@/features/jobs/types'

type JobResponse = {
  data: JobApplication | undefined
  jobStatus: 'success' | 'error' | 'pending'
  error: Error | null
  refetch: () => void
}

const jobDetailQuery = (id: string) =>
  queryOptions({
    queryKey: jobKeys.detail(id),
    queryFn: ({ signal }) => getJob(id, signal),
  })

export const useJob = (id: string): JobResponse => {
  const { data, status, error, refetch } = useQuery(jobDetailQuery(id))
  return { data, jobStatus: status, error, refetch }
}
