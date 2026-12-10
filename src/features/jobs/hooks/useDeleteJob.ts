import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteJob } from '@/features/jobs/api'
import { jobKeys } from '@/features/jobs/queryKeys'
import { statsKeys } from '@/features/dashboard/queryKeys'

export const useDeleteJob = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteJob,
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: jobKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: jobKeys.all })
      queryClient.invalidateQueries({ queryKey: statsKeys.all })
    },
  })
}
