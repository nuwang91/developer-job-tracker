import { ApiError } from '@/lib/ApiError'
import { z } from 'zod'

type HttpMethod = 'POST' | 'GET' | 'PATCH' | 'DELETE'

type Options<S extends z.ZodType> = {
  path: string
  schema: S
  method?: HttpMethod
  payload?: unknown
  signal?: AbortSignal
}

const BASE_URL = import.meta.env.VITE_BASE_API_URL ?? '/api'

export const request = async <S extends z.ZodType>(options: Options<S>): Promise<z.infer<S>> => {
  const { path, method = 'GET', payload, signal } = options
  let response: Response

  try {
    response = await fetch(BASE_URL + path, {
      method,
      ...(payload !== undefined ? { body: JSON.stringify(payload) } : {}),
      ...(signal && { signal }),
      ...(payload !== undefined && { headers: { 'Content-Type': 'application/json' } }),
    })
  } catch (e) {
    if (e instanceof Error && e.name === 'AbortError') {
      throw new ApiError({ message: 'Aborted', type: 'abort' })
    }
    throw new ApiError({ message: 'Network Error', type: 'network' })
  }

  if (!response.ok) {
    let message = `Request Failed ${response.statusText}`

    try {
      const errorResponse = await response.json()
      if (
        typeof errorResponse === 'object' &&
        errorResponse != null &&
        'message' in errorResponse &&
        typeof errorResponse.message === 'string'
      ) {
        message = errorResponse.message
      }
    } catch {
      // Parsing error on failed response
    }

    throw new ApiError({ message, status: response.status, type: 'http' })
  }

  // 204 No Content: the request succeeded but the body is empty (e.g. DELETE),
  // so skip response.json(), which would throw on an empty body.
  if (response.status === 204) {
    return undefined as z.infer<S>
  }

  let data: unknown
  try {
    data = await response.json()
  } catch {
    throw new ApiError({ message: 'Invalid JSON', type: 'parse' })
  }

  const result = options.schema.safeParse(data)
  if (!result.success) {
    console.error(z.prettifyError(result.error))
    throw new ApiError({ type: 'parse', message: 'Unexpected response from the server' })
  }
  return result.data
}
