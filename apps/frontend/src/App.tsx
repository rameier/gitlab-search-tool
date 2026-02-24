import { SearchBar } from './components/SearchBar.js'
import { ResultList } from './components/ResultList.js'
import { useSearch } from './hooks/useSearch.js'

export default function App() {
  const { results, loading, mode, setMode, search, clear } = useSearch()

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">GitLab Search</h1>
      </header>
      <main className="app-main">
        <SearchBar
          onSearch={search}
          onClear={clear}
          mode={mode}
          onModeChange={setMode}
          loading={loading}
        />
        <ResultList results={results} loading={loading} />
      </main>
    </div>
  )
}
