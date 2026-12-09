import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteJob } from '../api'
import { jobKeys } from '../queryKeys'
import { statsKeys } from '../../dashboard/queryKeys'

export const useDeleteJob = () => {
  const queryClient = useQueryClient()
  const deleteJobMutation = useMutation({
    mutationFn: deleteJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobKeys.all })
      queryClient.invalidateQueries({ queryKey: statsKeys.all })
    },
  })
  return { deleteJobMutation }
}
