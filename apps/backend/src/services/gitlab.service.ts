import axios from 'axios'
import type { GitLabProject, SearchResult } from '@gitlab-search/shared'

export class GitLabService {
  private readonly baseUrl: string
  private readonly token: string
  private readonly concurrency: number

  constructor() {
    this.baseUrl = process.env.GITLAB_BASE_URL!
    this.token = process.env.GITLAB_TOKEN!
    this.concurrency = Number(process.env.GITLAB_CONCURRENCY) || 20
  }

  private get headers() {
    return { 'PRIVATE-TOKEN': this.token }
  }

  async getGroupProjects(groupId: string): Promise<GitLabProject[]> {
    const projects: GitLabProject[] = []
    let page = 1

    while (true) {
      const { data } = await axios.get<GitLabProject[]>(
        `${this.baseUrl}/api/v4/groups/${groupId}/projects`,
        {
          headers: this.headers,
          params: { include_subgroups: true, per_page: 100, page },
        }
      )
      if (data.length === 0) break
      projects.push(...data)
      if (data.length < 100) break
      page++
    }

    return projects
  }

  async *searchAllRepos(query: string): AsyncGenerator<SearchResult> {
    const groupId = process.env.GITLAB_GROUP_ID!
    const projects = await this.getGroupProjects(groupId)

    for (let i = 0; i < projects.length; i += this.concurrency) {
      const batch = projects.slice(i, i + this.concurrency)
      const results = await Promise.allSettled(
        batch.map(p => this.searchInRepoWithProject(p, query))
      )
      for (const result of results) {
        if (result.status === 'fulfilled') {
          for (const item of result.value) {
            yield item
          }
        }
      }
    }
  }

  private async searchInRepoWithProject(
    project: GitLabProject,
    query: string
  ): Promise<SearchResult[]> {
    try {
      const { data } = await axios.get<GitLabBlobResult[]>(
        `${this.baseUrl}/api/v4/projects/${project.id}/search`,
        {
          headers: this.headers,
          params: { scope: 'blobs', search: query },
        }
      )

      return data.map(item => ({
        repo: project.path_with_namespace,
        repoId: project.id,
        repoUrl: project.web_url,
        file: item.path,
        fileUrl: `${project.web_url}/-/blob/${project.default_branch}/${item.path}`,
        line: item.startline,
        preview: item.data,
        matchType: 'syntax' as const,
      }))
    } catch {
      return []
    }
  }
}

interface GitLabBlobResult {
  basename: string
  data: string
  path: string
  filename: string
  id: null
  ref: string
  startline: number
  project_id: number
}
