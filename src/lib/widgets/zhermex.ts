import { tryCatch } from "~/lib/try-catch"
import type { WidgetConfig } from "~/lib/widgets"

// Réponses de l'API Zhermex (`/api/v1`, cf. openapi.json du dépôt zareix/zhermex).
type ZhermexHealthDetails = {
  status: string
  version: string
  profile: string
  uptime_secs: number
  active_runs: {
    total_count: number
    active_session_ids: string[]
  }
  mcp: {
    connected: number
    failed: number
    servers: Array<{
      name: string
      enabled: boolean
      connected: boolean
      error?: string | null
    }>
  }
  storage: {
    global_db_bytes: number
    profile_db_bytes: number
    profile_sessions_count: number
    profile_messages_count: number
    profile_runs_count: number
  }
  crons: {
    total: number
    enabled: number
    running: number
  }
}

type ZhermexCron = {
  id: string
  name: string
  enabled: boolean
  schedule: string
  kind: "prompt" | "script"
  next_run_at?: string | null
  last_run_at?: string | null
  /** "running" | "completed" | "failed" | "cancelled" */
  last_status?: string | null
}

type ZhermexSession = {
  id: string
  title: string
  source: string
  archived: boolean
  is_running: boolean
  updated_at: string
}

const fetchApi = <T>(config: WidgetConfig<"zhermex">, path: string, label: string) =>
  tryCatch(
    fetch(`${config.url}${path}`, {
      // Token API créé dans la webapp Zhermex (Settings → API tokens).
      headers: { Authorization: `Bearer ${config.apiKey}` },
    }).then((res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch Zhermex ${label}: ${res.statusText}`)
      }
      return res.json() as Promise<T>
    }),
  )

export const getWidgetData = async (config: WidgetConfig<"zhermex">) => {
  const [healthRes, cronsRes, sessionsRes] = await Promise.all([
    fetchApi<ZhermexHealthDetails>(config, "/api/v1/health/details", "health"),
    fetchApi<ZhermexCron[]>(config, "/api/v1/crons", "crons"),
    fetchApi<ZhermexSession[]>(config, "/api/v1/sessions?limit=4", "sessions"),
  ])
  if (healthRes.error) {
    throw healthRes.error
  }
  if (cronsRes.error) {
    throw cronsRes.error
  }

  const health = healthRes.data
  const sessions = (sessionsRes.data?.filter((session) => !session.archived) ?? []).map(
    (session) => ({
      id: session.id,
      title: session.title,
      source: session.source,
      isRunning: session.is_running,
      updatedAt: session.updated_at,
      href: config.webuiUrl
        ? `${config.webuiUrl}/sessions/${encodeURIComponent(session.id)}`
        : null,
    }),
  )

  return {
    health: {
      status: health.status,
      version: health.version,
      profile: health.profile,
      activeRuns: health.active_runs.total_count,
      failedMcp: health.mcp.servers
        // Les MCP sont connectés paresseusement et déconnectés après inactivité (idle) :
        // un serveur est en erreur uniquement si `error` est renseigné (cf. `mcp.failed` côté Zhermex).
        .filter((server) => server.enabled && !server.connected && Boolean(server.error))
        .map((server) => server.name),
      sessionsCount: health.storage.profile_sessions_count,
      messagesCount: health.storage.profile_messages_count,
    },
    jobs: (cronsRes.data ?? []).map((cron) => ({
      id: cron.id,
      name: cron.name,
      schedule: cron.schedule,
      enabled: cron.enabled,
      lastStatus: cron.last_status ?? null,
      lastRunAt: cron.last_run_at ?? null,
      nextRunAt: cron.next_run_at ?? null,
    })),
    sessions,
  }
}
