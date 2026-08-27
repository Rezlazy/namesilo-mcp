import type { ZodRawShape } from "zod";
import { z } from "zod";
import type { EndpointDef } from "../types.js";
import { flag, str } from "../types.js";

export const DOCS = "https://www.namesilo.com/api-reference";

export const contactRequired: ZodRawShape = {
  fn: str("First name"),
  ln: str("Last name"),
  ad: str("Mailing address"),
  cy: str("City"),
  st: str("State / province / territory"),
  zp: str("ZIP / postal code"),
  ct: str("Country (ISO 3166-1 alpha-2, e.g. US)"),
  em: str("Email address"),
  ph: str("Phone number"),
};

export const contactOptional: ZodRawShape = {
  cp: str("Company", true),
  ad2: str("Mailing address line 2", true),
  fx: str("Fax number", true),
  usnc: str("US nexus category (.us domains)", true),
  usap: str("US application purpose (.us domains)", true),
  calf: str("CIRA legal form (.ca domains)", true),
  caln: str("CIRA language (.ca domains)", true),
  caag: str("CIRA agreement version (.ca domains)", true),
  cawd: str("CIRA WHOIS display (.ca domains)", true),
};

export const contactOptionalOnRegister: ZodRawShape = {
  fn: str("First name (or pass contact_id)", true),
  ln: str("Last name", true),
  ad: str("Mailing address", true),
  cy: str("City", true),
  st: str("State / province / territory", true),
  zp: str("ZIP / postal code", true),
  ct: str("Country (ISO 3166-1 alpha-2, e.g. US)", true),
  em: str("Email address", true),
  ph: str("Phone number", true),
  ...contactOptional,
  contact_id: str("Existing contact profile ID", true),
};

export const nameservers: ZodRawShape = Object.fromEntries([
  ...Array.from({ length: 13 }, (_, i) => [
    `ns${i + 1}`,
    str(`Nameserver ${i + 1}`, true),
  ]),
  [
    "nameservers",
    z
      .array(z.string())
      .min(2)
      .max(13)
      .describe("2–13 nameservers; mapped to ns1–ns13")
      .optional(),
  ],
]);

export const requiredNameservers: ZodRawShape = {
  ns1: str("Nameserver 1 (or pass nameservers[])", true),
  ns2: str("Nameserver 2 (or pass nameservers[])", true),
  ns3: str("Nameserver 3", true),
  ns4: str("Nameserver 4", true),
  ns5: str("Nameserver 5", true),
  ns6: str("Nameserver 6", true),
  ns7: str("Nameserver 7", true),
  ns8: str("Nameserver 8", true),
  ns9: str("Nameserver 9", true),
  ns10: str("Nameserver 10", true),
  ns11: str("Nameserver 11", true),
  ns12: str("Nameserver 12", true),
  ns13: str("Nameserver 13", true),
  nameservers: z
    .array(z.string())
    .min(2)
    .max(13)
    .describe("2–13 nameservers; mapped to ns1–ns13")
    .optional(),
};

export const extraIps: ZodRawShape = Object.fromEntries(
  Array.from({ length: 12 }, (_, i) => [
    `ip${i + 2}`,
    str(`Additional glue IPv4/IPv6 address ${i + 2}`, true),
  ]),
);

export const privacyFlags = {
  private: flag("Enable free WHOIS privacy"),
  auto_renew: flag("Enable auto-renewal"),
};

export function ns(
  operation: string,
  description: string,
  params?: ZodRawShape,
  opts?: { batch?: boolean },
): EndpointDef {
  return {
    name: operation,
    operation,
    description: `${description} [${DOCS}]`,
    params,
    batch: opts?.batch,
  };
}
