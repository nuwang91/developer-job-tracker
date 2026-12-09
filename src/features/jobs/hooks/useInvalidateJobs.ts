import { useQueryClient } from '@tanstack/react-query'
import { statsKeys } from '../../dashboard/queryKeys'
import { jobKeys } from '../queryKeys'

export const useInvalidateJobs = () => {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: jobKeys.all }),
      queryClient.invalidateQueries({ queryKey: statsKeys.all }),
    ])
}
