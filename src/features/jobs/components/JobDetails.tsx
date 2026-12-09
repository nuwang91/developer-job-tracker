import { Link, useNavigate } from 'react-router'
import { Card, CardContent } from '@/components/ui/card'
import { StatusBadge } from '@/features/jobs/components/StatusBadge'
import { formatDate } from '@/lib/formatDate'
import { AlertCircle, Pencil, Trash } from 'lucide-react'
import { EditJobDialog } from './EditJobDialog'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'
import { deleteJob } from '@/features/jobs/api'
import { ApiError } from '@/lib/ApiError'
import { useJob } from '@/features/jobs/hooks/useJob'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/EmptyState'
import { ErrorState } from '@/components/ErrorState'
import { JobInterviews } from './JobInterviews'
import { SectionSwitcher } from '@/components/SectionSwitcher'
import { Activity, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { jobKeys } from '../queryKeys'
import { statsKeys } from '../../dashboard/queryKeys'

export type JobDetailsProps = {
  id: string
}

const TAB_OPTIONS = ['overview', 'interviews', 'notes'] as const

const getTabLabel = (tab: string) => {
  return tab.charAt(0).toUpperCase() + tab.slice(1, tab.length)
}

type TabTypes = (typeof TAB_OPTIONS)[number]

export const JobDetails = ({ id }: JobDetailsProps) => {
  const [activeTab, setActiveTab] = useState<TabTypes>(TAB_OPTIONS[0])
  const { data, jobStatus, isFetching, error, refetch } = useJob(id)
  const navigate = useNavigate()

  const queryClient = useQueryClient()

  const deleteJobMutation = useMutation({
    mutationFn: deleteJob,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: jobKeys.all }),
  })

  const onEditSuccess = () => {
    toast.add({
      type: 'success',
      title: 'Job Updated Successfully',
      priority: 'high',
    })
    queryClient.invalidateQueries({ queryKey: jobKeys.all })
    queryClient.invalidateQueries({ queryKey: statsKeys.all })
  }

  const deleteApplication = () => {
    deleteJobMutation.mutate(id, {
      onSuccess: () => {
        toast.add({
          type: 'success',
          title: 'Job deleted Successfully',
          priority: 'high',
        })
        navigate('/jobs', { replace: true })
      },
      onError: (e) => {
        const message = e instanceof ApiError ? e.message : 'Something went wrong!'
        toast.add({
          type: 'error',
          title: 'Job deletion unsuccessfull',
          description: message,
          priority: 'high',
        })
      },
    })
  }

  return (
    <>
      <Link to="/jobs" className="text-sm text-muted-foreground hover:text-foreground">
        ← All applications
      </Link>

      {jobStatus === 'pending' && (
        <>
          <Skeleton className="mt-4 h-8 w-1/2" />
          <Skeleton className="mt-6 h-40 w-full rounded-xl" />
        </>
      )}

      {jobStatus === 'error' &&
        error instanceof ApiError &&
        error.info.type === 'http' &&
        error.info.status === 404 && (
          <EmptyState
            title="Application not found"
            icon={<AlertCircle />}
            description={error.message}
            action={<Link to="/jobs">← All applications</Link>}
          ></EmptyState>
        )}

      {jobStatus === 'error' &&
        error instanceof ApiError &&
        error.info.type === 'http' &&
        error.info.status !== 404 && (
          <ErrorState
            title="Couldn't load application"
            icon={<AlertCircle />}
            description={error.message}
            onRetry={refetch}
          ></ErrorState>
        )}

      {(jobStatus === 'success' || isFetching) && data && (
        <>
          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-semibold">{data.role}</h1>
              <p className="text-muted-foreground">{data.company}</p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={data?.status} />
              <EditJobDialog
                trigger={
                  <Button variant="outline">
                    <Pencil /> Edit application
                  </Button>
                }
                currentValues={{
                  id: data.id,
                  company: data.company,
                  status: data.status,
                  role: data.role,
                  notes: data.notes ?? '',
                }}
                onUpdateJob={onEditSuccess}
              ></EditJobDialog>
              <Button variant="destructive" onClick={deleteApplication}>
                <Trash /> Delete application
              </Button>
            </div>
          </div>

          <div className="mt-6">
            <SectionSwitcher
              option={activeTab}
              options={TAB_OPTIONS}
              onTabChange={setActiveTab}
              ariaLabel="Job Details Tabs"
              getLabel={getTabLabel}
            ></SectionSwitcher>
          </div>

          <Activity mode={activeTab === 'overview' ? 'visible' : 'hidden'}>
            <Card className="mt-6">
              <CardContent>
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
                  <dt className="text-muted-foreground">Applied</dt>
                  <dd>{formatDate(data.createdAt, 'short')}</dd>
                  <dt className="text-muted-foreground">Interviews</dt>
                  <dd>{data.interviews.length}</dd>
                  <dt className="text-muted-foreground">Notes</dt>
                  <dd className="whitespace-pre-wrap">{data.notes || '—'}</dd>
                </dl>
              </CardContent>
            </Card>
          </Activity>

          <Activity mode={activeTab === 'interviews' ? 'visible' : 'hidden'}>
            <JobInterviews
              id={data.id}
              interviews={data.interviews}
              onChange={() => {
                queryClient.invalidateQueries({ queryKey: jobKeys.all })
                queryClient.invalidateQueries({ queryKey: statsKeys.all })
              }}
              onInterviewUpdated={() => {
                queryClient.invalidateQueries({ queryKey: jobKeys.all })
                queryClient.invalidateQueries({ queryKey: statsKeys.all })
              }}
              onInterviewDelete={() => {
                queryClient.invalidateQueries({ queryKey: jobKeys.all })
                queryClient.invalidateQueries({ queryKey: statsKeys.all })
              }}
            ></JobInterviews>
          </Activity>

          <Activity mode={activeTab === 'notes' ? 'visible' : 'hidden'}>
            <label htmlFor="notes-draft">Notes</label>
            <Textarea id="notes-draft" />
          </Activity>
        </>
      )}
    </>
  )
}
