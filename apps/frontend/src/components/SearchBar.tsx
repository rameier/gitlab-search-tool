import { useEffect, useRef, useState } from 'react'
import type { SearchMode } from '../hooks/useSearch.js'

interface SearchBarProps {
  onSearch: (query: string) => void
  onClear: () => void
  mode: SearchMode
  onModeChange: (mode: SearchMode) => void
  loading: boolean
}

export function SearchBar({
  onSearch,
  onClear,
  mode,
  onModeChange,
  loading,
}: SearchBarProps) {
  const [query, setQuery] = useState('')
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    if (!query.trim()) {
      onClear()
      return
    }

    debounceRef.current = setTimeout(() => {
      onSearch(query)
    }, 300)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query, onSearch, onClear])

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            mode === 'syntax'
              ? 'Komponente, Methode oder Bezeichner suchen…'
              : 'User Story oder Anforderung beschreiben…'
          }
          className="search-input"
          autoFocus
        />
        {loading && <span className="search-spinner" aria-label="Lädt…" />}
      </div>

      <div className="search-mode-toggle">
        <button
          className={`mode-btn ${mode === 'syntax' ? 'active' : ''}`}
          onClick={() => onModeChange('syntax')}
        >
          Syntaktisch
        </button>
        <button
          className={`mode-btn ${mode === 'semantic' ? 'active' : ''}`}
          onClick={() => onModeChange('semantic')}
        >
          Semantisch
        </button>
      </div>
    </div>
  )
}
