import type { FastifyInstance } from 'fastify'
import { GitLabService } from '../services/gitlab.service.js'

const gitlab = new GitLabService()

export async function searchSyntaxRoute(app: FastifyInstance) {
  app.get('/search/syntax', async (request, reply) => {
    const { q } = request.query as { q?: string }

    if (!q?.trim()) {
      return reply.status(400).send({ error: 'Missing query parameter: q' })
    }

    reply.raw.setHeader('Content-Type', 'text/event-stream')
    reply.raw.setHeader('Cache-Control', 'no-cache')
    reply.raw.setHeader('Connection', 'keep-alive')
    reply.raw.flushHeaders()

    try {
      for await (const result of gitlab.searchAllRepos(q)) {
        reply.raw.write(`data: ${JSON.stringify(result)}\n\n`)
      }
    } catch (err) {
      app.log.error(err, 'Error during syntax search')
    } finally {
      reply.raw.write('data: [DONE]\n\n')
      reply.raw.end()
    }
  })
}
