import type { SearchResult } from '@gitlab-search/shared'
import { ResultItem } from './ResultItem.js'

interface ResultListProps {
  results: SearchResult[]
  loading: boolean
}

// Gruppiert Ergebnisse nach Repo
function groupByRepo(results: SearchResult[]): Map<string, SearchResult[]> {
  const map = new Map<string, SearchResult[]>()
  for (const r of results) {
    const group = map.get(r.repo) ?? []
    group.push(r)
    map.set(r.repo, group)
  }
  return map
}

export function ResultList({ results, loading }: ResultListProps) {
  if (!loading && results.length === 0) {
    return <p className="results-empty">Keine Ergebnisse.</p>
  }

  const grouped = groupByRepo(results)

  return (
    <div className="result-list">
      {Array.from(grouped.entries()).map(([repo, items]) => {
        const repoUrl = items[0].repoUrl
        return (
          <div key={repo} className="result-group">
            <h2 className="result-repo">
              <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                {repo}
              </a>
              <span className="result-count">{items.length}</span>
            </h2>
            <div className="result-items">
              {items.map((r, i) => (
                <ResultItem key={`${r.file}-${r.line ?? i}`} result={r} />
              ))}
            </div>
          </div>
        )
      })}
      {loading && <p className="results-loading">Suche läuft…</p>}
    </div>
  )
}
