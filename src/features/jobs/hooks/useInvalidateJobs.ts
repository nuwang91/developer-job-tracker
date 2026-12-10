import { useQueryClient } from '@tanstack/react-query'
import { statsKeys } from '@/features/dashboard/queryKeys'
import { jobKeys } from '@/features/jobs/queryKeys'

export const useInvalidateJobs = () => {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: jobKeys.all }),
      queryClient.invalidateQueries({ queryKey: statsKeys.all }),
    ])
}
