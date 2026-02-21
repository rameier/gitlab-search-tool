# GitLab Search Tool – Session Memory

## Projektstatus
Setup-Schritte 1–4 abgeschlossen (2026-02-21).

## Abgeschlossene Setup-Schritte
1. ✅ Monorepo mit pnpm Workspaces (`pnpm-workspace.yaml`, root `package.json`, `tsconfig.base.json`)
2. ✅ `packages/shared` mit Types (`SearchResult`, `SearchRequest`, `IndexStatus`, `GitLabProject`, `Chunk`, `QdrantPoint`)
3. ✅ Docker Compose (`docker-compose.yml`) gestartet – Qdrant (6333) + Ollama (11434) laufen
4. ✅ Ollama Model `nomic-embed-text` gepullt (274 MB)

## Ausstehende Setup-Schritte (aus Spec)
5. Backend aufsetzen (Fastify, gitlab.service.ts, syntax search route mit SSE)
6. Frontend aufsetzen (Vite React, SearchBar, ResultList, SSE Hook)
7. Syntaktische Suche end-to-end testen
8. Ollama + Qdrant Services implementieren
9. Indexing Script bauen
10. Semantische Such-Route implementieren
11. Webhook Handler implementieren

## Wichtige Infos
- Package-Name shared: `@gitlab-search/shared`
- Docker Container: `gitlab-search-tool-qdrant-1`, `gitlab-search-tool-ollama-1`
- Backend Port: 3001, Qdrant: 6333, Ollama: 11434
- pnpm.onlyBuiltDependencies: ["esbuild"] in root package.json gesetzt

## Projektstruktur (erstellt)
```
gitlab-search-tool/
├── packages/shared/src/{types.ts, index.ts}
├── docker-compose.yml
├── .env.example
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.base.json
```
