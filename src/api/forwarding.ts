import type { EndpointDef } from "../types.js";
import { enumStr, str } from "../types.js";
import { ns } from "./helpers.js";

const forwardParams = {
  protocol: enumStr(["http", "https"], "Destination protocol"),
  address: str("Destination host/path, e.g. example.com or example.com/path"),
  method: enumStr(
    ["301", "302"],
    "Redirect type: 301 permanent or 302 temporary",
  ),
  meta_title: str("Optional masked-forward title", true),
  meta_description: str("Optional masked-forward description", true),
  meta_keywords: str("Optional masked-forward keywords", true),
};

export const forwardingEndpoints: EndpointDef[] = [
  ns("domainForward", "Forward a domain to another URL", {
    domain: str("Domain"),
    ...forwardParams,
  }),
  ns("domainForwardSubDomain", "Create or update a subdomain forward", {
    domain: str("Domain"),
    sub_domain: str("Subdomain label, e.g. www or blog"),
    ...forwardParams,
  }),
  ns("domainForwardSubDomainDelete", "Delete a subdomain forward", {
    domain: str("Domain"),
    sub_domain: str("Subdomain label"),
  }),
];
