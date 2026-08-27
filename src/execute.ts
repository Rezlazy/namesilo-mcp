import { z } from "zod";
import type { EndpointDef } from "./types.js";
import type { NameSiloClient } from "./client.js";

const NS_KEYS = Array.from({ length: 13 }, (_, i) => `ns${i + 1}`);

function expandNameservers(
  args: Record<string, unknown>,
): Record<string, unknown> {
  const list = args.nameservers;
  if (!Array.isArray(list) || list.length === 0) {
    const { nameservers: _, ...rest } = args;
    return rest;
  }

  const next: Record<string, unknown> = { ...args };
  delete next.nameservers;
  list.forEach((ns, index) => {
    if (index < 13 && next[NS_KEYS[index]] === undefined) {
      next[NS_KEYS[index]] = ns;
    }
  });
  return next;
}

function joinCsv(
  args: Record<string, unknown>,
  key: string,
): Record<string, unknown> {
  const value = args[key];
  if (!Array.isArray(value)) return args;
  return { ...args, [key]: value.join(",") };
}

export function buildZodShape(def: EndpointDef): Record<string, z.ZodTypeAny> {
  return (def.params ?? {}) as Record<string, z.ZodTypeAny>;
}

export function mapArgs(
  def: EndpointDef,
  args: Record<string, unknown>,
): Record<string, unknown> {
  let mapped = expandNameservers(args);

  mapped = joinCsv(mapped, "domain");
  if (def.operation !== "domainPush") {
    mapped = joinCsv(mapped, "domains");
  }

  const query: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(mapped)) {
    if (value === undefined || value === null || value === "") continue;
    query[key] = value;
  }
  return query;
}

export async function executeEndpoint(
  client: NameSiloClient,
  def: EndpointDef,
  args: Record<string, unknown>,
): Promise<unknown> {
  return client.request(def.operation, mapArgs(def, args), {
    batch: def.batch,
  });
}
