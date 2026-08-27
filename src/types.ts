import { z, type ZodRawShape } from "zod";

export interface EndpointDef {
  name: string;
  /** NameSilo API operation, e.g. listDomains */
  operation: string;
  description: string;
  params?: ZodRawShape;
  /** Force /apibatch (required for registerDomainDrop) */
  batch?: boolean;
}

export function str(desc: string, optional = false) {
  const s = z.string().describe(desc);
  return optional ? s.optional() : s;
}

export function num(desc: string, optional = false) {
  const s = z.number().describe(desc);
  return optional ? s.optional() : s;
}

export function flag(desc: string, optional = true) {
  const s = z
    .union([z.boolean(), z.literal(0), z.literal(1)])
    .describe(`${desc} (1/true = yes, 0/false = no)`);
  return optional ? s.optional() : s;
}

export function enumStr<T extends [string, ...string[]]>(
  values: T,
  desc: string,
  optional = false,
) {
  const s = z.enum(values).describe(desc);
  return optional ? s.optional() : s;
}

export function strList(desc: string, optional = false) {
  const s = z
    .union([z.string(), z.array(z.string())])
    .describe(desc);
  return optional ? s.optional() : s;
}
