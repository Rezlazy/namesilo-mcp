import type { NameSiloConfig } from "./config.js";

/** HTTP 2xx plus NameSilo "already in that state" replies. */
const SUCCESS_CODES = new Set([
  300, 250, 251, 252, 253, 255, 256,
]);

export class NameSiloApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly operation: string,
    readonly url: string,
    readonly body: unknown,
    readonly code?: number,
  ) {
    super(message);
    this.name = "NameSiloApiError";
  }
}

export interface RequestOptions {
  batch?: boolean;
}

function serializeValue(value: unknown): string | string[] | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === "boolean") return value ? "1" : "0";
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined && item !== null && item !== "")
      .map(String);
  }
  return String(value);
}

export function redactKey(url: string): string {
  return url.replace(/([?&]key=)[^&]*/g, "$1REDACTED");
}

export function buildQuery(
  apiKey: string,
  query?: Record<string, unknown>,
): string {
  const params = new URLSearchParams({
    version: "1",
    type: "json",
    key: apiKey,
  });

  if (query) {
    for (const [key, raw] of Object.entries(query)) {
      if (raw === undefined || raw === null || raw === "") continue;
      const value = serializeValue(raw);
      if (value === undefined) continue;
      if (Array.isArray(value)) {
        for (const item of value) params.append(key, item);
      } else {
        params.set(key, value);
      }
    }
  }

  return `?${params.toString()}`;
}

function replyCode(reply: Record<string, unknown>): number | undefined {
  const raw = reply.code;
  if (typeof raw === "number") return raw;
  if (typeof raw === "string" && raw !== "") {
    const parsed = Number(raw);
    return Number.isNaN(parsed) ? undefined : parsed;
  }
  return undefined;
}

export class NameSiloClient {
  constructor(
    private readonly config: NameSiloConfig,
    private readonly fetchFn: typeof fetch = fetch,
  ) {}

  async request<T = unknown>(
    operation: string,
    query?: Record<string, unknown>,
    options: RequestOptions = {},
  ): Promise<T> {
    const base = options.batch ? this.config.batchUrl : this.config.apiUrl;
    const url = `${base}/${operation}${buildQuery(this.config.apiKey, query)}`;

    const res = await this.fetchFn(url, {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    const text = await res.text();

    let parsed: unknown = null;
    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = text;
      }
    }

    const safeUrl = redactKey(url);

    if (!res.ok) {
      throw new NameSiloApiError(
        `NameSilo API ${operation} → ${res.status}: ${text || res.statusText}`,
        res.status,
        operation,
        safeUrl,
        parsed,
      );
    }

    const envelope = parsed as {
      request?: unknown;
      reply?: Record<string, unknown>;
    } | null;
    const reply =
      envelope && typeof envelope === "object" && envelope.reply
        ? envelope.reply
        : (parsed as Record<string, unknown> | null);

    if (!reply || typeof reply !== "object") {
      throw new NameSiloApiError(
        `NameSilo API ${operation} returned an unexpected body`,
        res.status,
        operation,
        safeUrl,
        parsed,
      );
    }

    const code = replyCode(reply);
    if (code !== undefined && !SUCCESS_CODES.has(code)) {
      const detail =
        typeof reply.detail === "string" ? reply.detail : JSON.stringify(reply);
      throw new NameSiloApiError(
        `NameSilo API ${operation} → code ${code}: ${detail}`,
        res.status,
        operation,
        safeUrl,
        reply,
        code,
      );
    }

    return reply as T;
  }
}
