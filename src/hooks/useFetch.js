import { useCallback, useEffect, useState } from 'react'

/**
 * Runs an async request and tracks loading / error / data.
 * `fetcher` must be memoised (useCallback or a module-level function).
 * Outdated requests are aborted, so a slow response can never overwrite a newer one.
 */
export function useFetch(fetcher) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({ fetcher: null, attempt: 0, data: null, error: null })

  useEffect(() => {
    const controller = new AbortController()
    const settle = (result) => {
      if (!controller.signal.aborted) setState({ fetcher, attempt, ...result })
    }

    fetcher(controller.signal).then(
      (data) => settle({ data, error: null }),
      (error) => settle({ data: null, error }),
    )

    return () => controller.abort()
  }, [fetcher, attempt])

  const loading = state.fetcher !== fetcher || state.attempt !== attempt
  const retry = useCallback(() => setAttempt((value) => value + 1), [])

  return {
    data: loading ? null : state.data,
    error: loading ? null : state.error,
    loading,
    retry,
  }
}
