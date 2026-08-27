import type { EndpointDef } from "../types.js";
import { str } from "../types.js";
import {
  contactOptional,
  contactRequired,
  ns,
} from "./helpers.js";

export const contactEndpoints: EndpointDef[] = [
  ns("contactList", "List contact profiles, or fetch one by contact_id", {
    contact_id: str("Contact profile ID", true),
  }),
  ns("contactAdd", "Create a contact profile. Returns contact_id.", {
    ...contactRequired,
    ...contactOptional,
  }),
  ns("contactUpdate", "Update an existing contact profile", {
    contact_id: str("Contact profile ID"),
    ...contactRequired,
    ...contactOptional,
  }),
  ns("contactDelete", "Delete a contact profile that is not in use", {
    contact_id: str("Contact profile ID"),
  }),
  ns(
    "contactDomainAssociate",
    "Attach contact profiles to a domain (registrant / admin / billing / tech)",
    {
      domain: str("Domain"),
      contact_id: str(
        "Single contact ID applied to every role that is not set individually",
        true,
      ),
      registrant: str("Registrant contact ID", true),
      administrative: str("Administrative contact ID", true),
      billing: str("Billing contact ID", true),
      technical: str("Technical contact ID", true),
    },
  ),
];
