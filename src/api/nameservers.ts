import type { EndpointDef } from "../types.js";
import { str, strList } from "../types.js";
import { extraIps, ns, requiredNameservers } from "./helpers.js";

export const nameserverEndpoints: EndpointDef[] = [
  ns(
    "changeNameServers",
    "Set nameservers for up to 200 domains. Provide ns1+ns2 (or nameservers[]).",
    {
      domain: strList(
        "Domain(s) to update (comma-separated or array, max 200). API param is `domain`.",
      ),
      ...requiredNameservers,
    },
  ),
  ns(
    "listRegisteredNameServers",
    "List registered (glue) nameservers for a domain",
    {
      domain: str("Domain"),
    },
  ),
  ns("addRegisteredNameServer", "Register a glue nameserver host for a domain", {
    domain: str("Domain"),
    new_host: str("Host label to create, e.g. ns1"),
    ip1: str("Primary glue IPv4/IPv6 address"),
    ...extraIps,
  }),
  ns(
    "modifyRegisteredNameServer",
    "Change host name and/or glue IPs of a registered nameserver",
    {
      domain: str("Domain"),
      current_host: str("Current host label"),
      new_host: str("New host label"),
      ip1: str("Primary glue IPv4/IPv6 address"),
      ...extraIps,
    },
  ),
  ns("deleteRegisteredNameServer", "Delete a registered glue nameserver", {
    domain: str("Domain"),
    current_host: str("Host label to delete"),
  }),
];
