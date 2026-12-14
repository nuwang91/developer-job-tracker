import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/index.css'
import { router } from '@/app/router.tsx'
import { RouterProvider } from 'react-router/dom'
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ApiError } from '@/lib/ApiError'
import { toast } from '@/components/ui/toast'

// To make sure mock server is up before React renders the UI
async function enableMocking() {
  if (!import.meta.env.DEV) return
  const { worker } = await import('./mocks/browser')
  await worker.start()
}

// We want to retry queries on network errors and server errors (5xx), but not on client errors (4xx)
const isClientError = (error: unknown) =>
  (error instanceof ApiError &&
    error.info.type === 'http' &&
    error.info.status >= 400 &&
    error.info.status < 500) ||
  (error instanceof ApiError && error.info.type === 'parse')

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (query.state.data !== undefined) {
        toast.add({
          type: 'error',
          title: "Couldn't refresh",
          description: error.message,
        })
      }
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (failureCount, error) => (isClientError(error) ? false : failureCount < 3),
    },
  },
})

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ReactQueryDevtools />
      </QueryClientProvider>
    </StrictMode>,
  )
})
