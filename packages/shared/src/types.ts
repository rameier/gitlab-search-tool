export interface SearchResult {
  repo: string
  repoId: number
  repoUrl: string
  file: string
  fileUrl: string
  line?: number
  preview: string
  matchType: 'syntax' | 'semantic'
  score?: number  // nur bei semantic
}

export interface SearchRequest {
  query: string
  mode: 'syntax' | 'semantic'
  limit?: number
}

export interface IndexStatus {
  totalRepos: number
  indexedRepos: number
  totalChunks: number
  lastUpdated: string
}

export interface GitLabProject {
  id: number
  name: string
  path_with_namespace: string
  web_url: string
  default_branch: string
}

export interface Chunk {
  content: string
  filePath: string
  startLine: number
  endLine: number
  language: string
}

export interface QdrantPoint {
  id: string
  vector: number[]
  payload: {
    repo: string
    repoId: number
    repoUrl: string
    filePath: string
    fileUrl: string
    startLine: number
    endLine: number
    language: string
    preview: string
  }
}
