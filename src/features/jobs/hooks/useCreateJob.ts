import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createJob } from '../api'
import { jobKeys } from '../queryKeys'
import { statsKeys } from '../../dashboard/queryKeys'

export const useCreateJob = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobKeys.all })
      queryClient.invalidateQueries({ queryKey: statsKeys.all })
    },
  })
}
