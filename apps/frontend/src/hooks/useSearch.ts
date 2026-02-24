import { useCallback, useRef, useState } from 'react'
import type { SearchResult } from '@gitlab-search/shared'

export type SearchMode = 'syntax' | 'semantic'

export function useSearch() {
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState<SearchMode>('syntax')
  const esRef = useRef<EventSource | null>(null)

  const search = useCallback(
    (query: string) => {
      if (!query.trim()) return

      // Abort laufende Suche
      esRef.current?.close()
      setResults([])
      setLoading(true)

      if (mode === 'syntax') {
        const es = new EventSource(
          `/api/search/syntax?q=${encodeURIComponent(query)}`
        )
        esRef.current = es

        es.onmessage = (e) => {
          if (e.data === '[DONE]') {
            setLoading(false)
            es.close()
            return
          }
          try {
            const result = JSON.parse(e.data) as SearchResult
            setResults((prev) => [...prev, result])
          } catch {
            // malformed event – ignore
          }
        }

        es.onerror = () => {
          setLoading(false)
          es.close()
        }
      }
    },
    [mode]
  )

  const clear = useCallback(() => {
    esRef.current?.close()
    setResults([])
    setLoading(false)
  }, [])

  return { results, loading, mode, setMode, search, clear }
}
