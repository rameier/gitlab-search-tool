import type { SearchResult } from '@gitlab-search/shared'

interface ResultItemProps {
  result: SearchResult
}

export function ResultItem({ result }: ResultItemProps) {
  return (
    <div className="result-item">
      <div className="result-meta">
        <a
          href={result.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="result-file"
        >
          {result.file}
          {result.line != null && (
            <span className="result-line">:{result.line}</span>
          )}
        </a>
        {result.score != null && (
          <span className="result-score" title="Ähnlichkeits-Score">
            {(result.score * 100).toFixed(0)}%
          </span>
        )}
      </div>
      <pre className="result-preview">
        <code>{result.preview}</code>
      </pre>
    </div>
  )
}
