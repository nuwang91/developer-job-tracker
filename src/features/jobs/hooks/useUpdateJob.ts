import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateJob } from '@/features/jobs/api'
import { jobKeys } from '@/features/jobs/queryKeys'
import { statsKeys } from '@/features/dashboard/queryKeys'
import type { JobInput } from '@/features/jobs/types'

export const useUpdateJob = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: JobInput }) => updateJob(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobKeys.all })
      queryClient.invalidateQueries({ queryKey: statsKeys.all })
    },
  })
}
