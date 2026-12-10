import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createJob } from '@/features/jobs/api'
import { jobKeys } from '@/features/jobs/queryKeys'
import { statsKeys } from '@/features/dashboard/queryKeys'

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
