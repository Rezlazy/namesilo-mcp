import type { EndpointDef } from "../types.js";
import { str } from "../types.js";
import { ns } from "./helpers.js";

export const emailEndpoints: EndpointDef[] = [
  ns("listEmailForwards", "List email forwards configured on a domain", {
    domain: str("Domain"),
  }),
  ns(
    "configureEmailForward",
    "Create or update an email forward (local part → destination addresses)",
    {
      domain: str("Domain"),
      email: str("Local part only, e.g. info for info@domain"),
      forward1: str("Primary destination email"),
      forward2: str("Additional destination email", true),
      forward3: str("Additional destination email", true),
      forward4: str("Additional destination email", true),
      forward5: str("Additional destination email", true),
    },
  ),
  ns("deleteEmailForward", "Delete an email forward", {
    domain: str("Domain"),
    email: str("Local part only, e.g. info"),
  }),
  ns(
    "registrantVerificationStatus",
    "List registrant email addresses and whether they are ICANN-verified",
  ),
  ns(
    "emailVerification",
    "Send (or re-send) the ICANN registrant email verification message",
    {
      email: str("Registrant email address"),
    },
  ),
];
