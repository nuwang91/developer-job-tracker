import { useState, type ReactElement } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { JobForm } from '@/features/jobs/components/JobForm'
import type { JobApplication, JobInput } from '@/features/jobs/types'
import { updateJob } from '@/features/jobs/api'
import { useQueryClient, useMutation } from '@tanstack/react-query'
import { jobKeys } from '../queryKeys'

type EditJobDialogProps = {
  trigger: ReactElement
  onUpdateJob: () => void
  currentValues: JobInput & Pick<JobApplication, 'id'>
}

export const EditJobDialog = ({ trigger, onUpdateJob, currentValues }: EditJobDialogProps) => {
  const [open, setOpen] = useState(false)
  const queryClient = useQueryClient()
  const updateJobMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: JobInput }) => updateJob(id, values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: jobKeys.all }),
  })
  const onSave = async (values: JobInput) => {
    updateJobMutation.mutate(
      { id: currentValues.id, values },
      {
        onSuccess: () => {
          setOpen(false)
          onUpdateJob()
        },
      },
    )
  }
  const { company, role, status, notes } = currentValues
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger}></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update application</DialogTitle>
          <DialogDescription>Edit job application</DialogDescription>
        </DialogHeader>
        <JobForm
          initialValues={{ company, status, role, notes }}
          cancelLabel="Cancel"
          submitLabel="Update application"
          onSubmit={onSave}
          onCancel={() => {
            setOpen(false)
          }}
        ></JobForm>
      </DialogContent>
    </Dialog>
  )
}
