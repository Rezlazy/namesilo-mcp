import type { EndpointDef } from "../types.js";
import { str } from "../types.js";
import { ns } from "./helpers.js";

export const privacyEndpoints: EndpointDef[] = [
  ns("addPrivacy", "Enable free WHOIS privacy on a domain", {
    domain: str("Domain"),
  }),
  ns("removePrivacy", "Disable WHOIS privacy on a domain", {
    domain: str("Domain"),
  }),
];
