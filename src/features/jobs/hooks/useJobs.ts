import type { JobApplication } from '@/features/jobs/types'
import { queryOptions, useQuery } from '@tanstack/react-query'
import { getJobs } from '../api'
import { jobKeys } from '../queryKeys'

type JobsResponse = {
  data: JobApplication[] | undefined
  jobStatus: 'success' | 'error' | 'pending'
  isFetching: boolean
  error: Error | null
}

export const useJobs = (): JobsResponse => {
  const jobsQuery = () =>
    queryOptions({
      queryKey: jobKeys.all,
      queryFn: ({ signal }) => getJobs(signal),
    })

  const { data, status, isFetching, error } = useQuery(jobsQuery())
  return { data, jobStatus: status, isFetching, error }
}
