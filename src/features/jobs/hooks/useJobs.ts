import type { JobApplication } from '@/features/jobs/types'
import { queryOptions, useQuery } from '@tanstack/react-query'
import { getJobs } from '@/features/jobs/api'
import { jobKeys } from '@/features/jobs/queryKeys'

type JobsResponse = {
  data: JobApplication[] | undefined
  jobStatus: 'success' | 'error' | 'pending'
  isFetching: boolean
  error: Error | null
  refetch: () => void
  isPending: boolean
}

const jobsListQuery = () =>
  queryOptions({
    queryKey: jobKeys.list(),
    queryFn: ({ signal }) => getJobs(signal),
  })

export const useJobs = (): JobsResponse => {
  const { data, status, isFetching, error, refetch, isPending } = useQuery(jobsListQuery())
  return { data, jobStatus: status, isFetching, error, refetch, isPending }
}
