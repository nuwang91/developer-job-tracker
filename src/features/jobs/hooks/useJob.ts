import { getJob } from '@/features/jobs/api'
import { jobKeys } from '../queryKeys'
import { queryOptions, useQuery } from '@tanstack/react-query'
import type { JobApplication } from '../types'

type JobResponse = {
  data: JobApplication | undefined
  jobStatus: 'success' | 'error' | 'pending'
  isFetching: boolean
  error: Error | null
  refetch: () => void
}

export const useJob = (id: string): JobResponse => {
  const jobQuery = () =>
    queryOptions({
      queryKey: jobKeys.detail(id),
      queryFn: ({ signal }) => getJob(id, signal),
    })

  const { data, status, isFetching, error, refetch } = useQuery(jobQuery())
  return { data, jobStatus: status, isFetching, error, refetch }
}
