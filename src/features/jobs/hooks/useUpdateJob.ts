import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateJob } from '../api'
import { jobKeys } from '../queryKeys'
import { statsKeys } from '../../dashboard/queryKeys'
import type { JobInput } from '../types'

export const useUpdateJob = () => {
  const queryClient = useQueryClient()
  const updateJobMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: JobInput }) => updateJob(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobKeys.all })
      queryClient.invalidateQueries({ queryKey: statsKeys.all })
    },
  })

  return { updateJobMutation }
}
