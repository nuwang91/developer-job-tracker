import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { APPLICATION_STATUSES, type JobInput } from '../types'
import { useState } from 'react'
import { ChipGroup } from '@/components/ChipGroup'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ApiError } from '@/lib/ApiError'
import { JobInputSchema } from '../schemas'
import { z } from 'zod'

type JobFormProps = {
  initialValues: JobInput
  onSubmit: (values: JobInput) => Promise<void>
  submitLabel: string
  cancelLabel: string
  onCancel: () => void
}

export const JobForm = ({
  initialValues,
  onSubmit,
  submitLabel,
  cancelLabel,
  onCancel,
}: JobFormProps) => {
  const [formValues, setFormValues] = useState<JobInput>(initialValues)
  const [submitted, setSubmitted] = useState(false)
  const [pending, setPending] = useState(false)
  const [serverError, setServerError] = useState('')

  const result = JobInputSchema.safeParse(formValues)
  const fieldErrors = result.success ? {} : z.flattenError(result.error).fieldErrors

  const onSave = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    setServerError('')
    if (!result.success) {
      return
    }
    setPending(true)
    try {
      await onSubmit(result.data)
    } catch (e) {
      setServerError(e instanceof ApiError ? e.message : 'Something went wrong!')
    } finally {
      setPending(false)
    }
  }

  const onFieldChange = <K extends keyof JobInput>(key: K, value: JobInput[K]) => {
    setFormValues((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <form className="grid gap-4" noValidate onSubmit={onSave}>
      <Field data-invalid={submitted && !!fieldErrors.company}>
        <FieldLabel htmlFor="company">Company</FieldLabel>
        <Input
          id="company"
          type="text"
          placeholder="Company"
          aria-invalid={submitted && !!fieldErrors.company}
          value={formValues.company}
          onChange={(e) => onFieldChange('company', e.target.value)}
        />
        {submitted && !!fieldErrors.company && (
          <FieldError errors={[{ message: fieldErrors.company?.[0] }]} />
        )}
      </Field>
      <Field data-invalid={submitted && !!fieldErrors.role}>
        <FieldLabel htmlFor="role">Role</FieldLabel>
        <Input
          id="role"
          type="text"
          placeholder="Role"
          aria-invalid={submitted && !!fieldErrors.role}
          value={formValues.role}
          onChange={(e) => onFieldChange('role', e.target.value)}
        />
        {submitted && !!fieldErrors.role && (
          <FieldError errors={[{ message: fieldErrors.role?.[0] }]} />
        )}
      </Field>

      <Field>
        <FieldLabel>Status</FieldLabel>
        <ChipGroup
          options={APPLICATION_STATUSES}
          value={formValues.status}
          ariaLabel="Status"
          onChange={(e) => onFieldChange('status', e)}
        ></ChipGroup>
      </Field>

      <Field data-invalid={submitted && !!fieldErrors.notes}>
        <FieldLabel htmlFor="notes">Notes</FieldLabel>
        <Textarea
          id="notes"
          placeholder="Notes"
          aria-invalid={submitted && !!fieldErrors.notes}
          value={formValues.notes}
          onChange={(e) => onFieldChange('notes', e.target.value)}
        ></Textarea>
        {submitted && !!fieldErrors.notes && (
          <FieldError errors={[{ message: fieldErrors.notes?.[0] }]} />
        )}
      </Field>

      <p role="alert" className="text-sm text-destructive">
        {serverError}
      </p>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button type="submit" disabled={pending}>
          {pending ? 'Saving…' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
