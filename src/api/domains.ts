import type { EndpointDef } from "../types.js";
import { flag, num, str, strList } from "../types.js";
import {
  contactOptionalOnRegister,
  nameservers,
  ns,
  privacyFlags,
} from "./helpers.js";

export const domainEndpoints: EndpointDef[] = [
  ns(
    "checkRegisterAvailability",
    "Check whether up to 200 domains can be registered right now",
    {
      domains: strList(
        "Domain(s) to check (comma-separated string or array, max 200)",
      ),
    },
  ),
  ns(
    "registerDomain",
    "Register a domain. Spends account funds (or payment_id). Prefer an existing contact_id.",
    {
      domain: str("Domain to register"),
      years: num("Registration term in years (typically 1–10)"),
      payment_id: str(
        "Verified credit-card profile ID. Omit to charge account funds",
        true,
      ),
      portfolio: str("Portfolio to assign the new domain to", true),
      coupon: str("Coupon code", true),
      ...privacyFlags,
      ...nameservers,
      ...contactOptionalOnRegister,
    },
  ),
  ns(
    "registerDomainDrop",
    "Register a dropping domain (drop-catch). Always sent to /apibatch.",
    {
      domain: str("Domain to catch"),
      years: num("Registration term in years"),
      ...privacyFlags,
    },
    { batch: true },
  ),
  ns("renewDomain", "Renew a domain you already own. Spends account funds.", {
    domain: str("Domain to renew"),
    years: num("Renewal term in years"),
    payment_id: str(
      "Verified credit-card profile ID. Omit to charge account funds",
      true,
    ),
    coupon: str("Coupon code", true),
  }),
  ns(
    "listDomains",
    "List active domains in the account. Optionally filter by portfolio.",
    {
      portfolio: str("Portfolio name to filter by", true),
    },
  ),
  ns("getDomainInfo", "Get status, dates, lock, privacy, NS, and contacts for a domain", {
    domain: str("Domain in the account"),
  }),
  ns("addAutoRenewal", "Turn on auto-renewal for a domain", {
    domain: str("Domain"),
  }),
  ns("removeAutoRenewal", "Turn off auto-renewal for a domain", {
    domain: str("Domain"),
  }),
  ns("domainLock", "Lock a domain to prevent unauthorized transfer", {
    domain: str("Domain"),
  }),
  ns("domainUnlock", "Unlock a domain so it can be transferred away", {
    domain: str("Domain"),
  }),
  ns(
    "domainPush",
    "Push domains to another NameSilo account (recipient must exist)",
    {
      recipientLogin: str("Recipient NameSilo username / login"),
      domains: strList("Domain(s) to push (array or comma-separated)"),
    },
  ),
  ns("whoisInfo", "Look up WHOIS data for a domain", {
    domain: str("Domain name"),
  }),
  ns(
    "listExpiringDomains",
    "List domains in the account that expire within N days",
    {
      daysCount: num("Look-ahead window in days"),
      page: num("Page number", true),
      pageSize: num("Page size", true),
    },
  ),
  ns(
    "countExpiringDomains",
    "Count domains in the account that expire within N days",
    {
      daysCount: num("Look-ahead window in days"),
    },
  ),
  ns("getPrices", "Return NameSilo registration / transfer / renew prices by TLD", {
    retail_prices: flag("Return retail (non-account) prices", true),
    registration_domains: str(
      "Comma-separated domains to price for registration",
      true,
    ),
  }),
];
