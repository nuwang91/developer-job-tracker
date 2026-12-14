import { request } from '@/lib/api-client'
import type {
  Interview,
  InterviewInput,
  InterviewUpdate,
  JobApplication,
  JobInput,
} from '@/features/jobs/types'
import { InterviewSchema, JobSchema } from './schemas'
import { z } from 'zod'

type JobUpdate = Partial<JobInput>

export const getJobs = (signal?: AbortSignal): Promise<JobApplication[]> => {
  return request({ path: '/jobs', signal, schema: z.array(JobSchema) })
}

export const getJob = (id: string, signal?: AbortSignal): Promise<JobApplication> => {
  // Ids are interpolated into the URL path, so encode them: a `/`, `?`, `#` or `%` in an id
  // would otherwise change which route is hit (or truncate the path), not just the id value.
  // The same applies to every `:id` / `:interviewId` segment below.
  return request({ path: `/jobs/${encodeURIComponent(id)}`, signal, schema: JobSchema })
}

export const createJob = (payload: JobInput): Promise<JobApplication> => {
  return request({
    path: '/jobs',
    payload,
    method: 'POST',
    schema: JobSchema,
  })
}

export const updateJob = (id: string, payload: JobUpdate): Promise<JobApplication> => {
  return request({
    path: `/jobs/${encodeURIComponent(id)}`,
    payload,
    method: 'PATCH',
    schema: JobSchema,
  })
}

export const deleteJob = (id: string): Promise<void> => {
  return request({ path: `/jobs/${encodeURIComponent(id)}`, method: 'DELETE', schema: z.void() })
}

export const createInterview = (id: string, payload: InterviewInput): Promise<Interview> => {
  return request({
    path: `/jobs/${encodeURIComponent(id)}/interviews`,
    payload,
    method: 'POST',
    schema: InterviewSchema,
  })
}

export const updateInterview = (
  id: string,
  interviewId: string,
  payload: InterviewUpdate,
): Promise<Interview> => {
  return request({
    path: `/jobs/${encodeURIComponent(id)}/interviews/${encodeURIComponent(interviewId)}`,
    payload,
    method: 'PATCH',
    schema: InterviewSchema,
  })
}

export const deleteInterview = (id: string, interviewId: string): Promise<void> => {
  return request({
    path: `/jobs/${encodeURIComponent(id)}/interviews/${encodeURIComponent(interviewId)}`,
    method: 'DELETE',
    schema: z.void(),
  })
}
