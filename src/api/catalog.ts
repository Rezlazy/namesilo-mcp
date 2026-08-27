import type { EndpointDef } from "../types.js";
import { accountEndpoints } from "./account.js";
import { auctionEndpoints } from "./auctions.js";
import { contactEndpoints } from "./contacts.js";
import { dnsEndpoints } from "./dns.js";
import { domainEndpoints } from "./domains.js";
import { emailEndpoints } from "./email.js";
import { forwardingEndpoints } from "./forwarding.js";
import { marketplaceEndpoints } from "./marketplace.js";
import { nameserverEndpoints } from "./nameservers.js";
import { portfolioEndpoints } from "./portfolio.js";
import { privacyEndpoints } from "./privacy.js";
import { transferEndpoints } from "./transfer.js";

export const catalog: EndpointDef[] = [
  ...domainEndpoints,
  ...transferEndpoints,
  ...contactEndpoints,
  ...dnsEndpoints,
  ...nameserverEndpoints,
  ...privacyEndpoints,
  ...forwardingEndpoints,
  ...emailEndpoints,
  ...portfolioEndpoints,
  ...accountEndpoints,
  ...marketplaceEndpoints,
  ...auctionEndpoints,
];

export function assertUniqueToolNames(defs: EndpointDef[] = catalog): void {
  const seen = new Set<string>();
  for (const def of defs) {
    if (seen.has(def.name)) {
      throw new Error(`Duplicate tool name: ${def.name}`);
    }
    seen.add(def.name);
  }
}
