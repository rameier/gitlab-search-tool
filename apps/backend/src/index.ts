import { config } from 'dotenv'
config()

import Fastify from 'fastify'
import cors from '@fastify/cors'
import { searchSyntaxRoute } from './routes/search.syntax.js'

const app = Fastify({ logger: { level: 'info' } })

await app.register(cors, { origin: true })
await app.register(searchSyntaxRoute, { prefix: '/api' })

const port = Number(process.env.PORT) || 3001
await app.listen({ port, host: '0.0.0.0' })
