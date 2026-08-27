import type { EndpointDef } from "../types.js";
import { flag, str, strList } from "../types.js";
import { contactOptionalOnRegister, ns } from "./helpers.js";

export const transferEndpoints: EndpointDef[] = [
  ns(
    "checkTransferAvailability",
    "Check whether up to 200 domains can be transferred into the account",
    {
      domains: strList(
        "Domain(s) to check (comma-separated string or array, max 200)",
      ),
    },
  ),
  ns(
    "transferDomain",
    "Start an inbound domain transfer. Spends account funds. EPP/auth code usually required.",
    {
      domain: str("Domain to transfer in"),
      auth: str("EPP / auth code from the current registrar", true),
      payment_id: str(
        "Verified credit-card profile ID. Omit to charge account funds",
        true,
      ),
      portfolio: str("Portfolio to assign the domain to", true),
      coupon: str("Coupon code", true),
      private: flag("Enable free WHOIS privacy"),
      auto_renew: flag("Enable auto-renewal"),
      ...contactOptionalOnRegister,
    },
  ),
  ns("checkTransferStatus", "Get status of an inbound transfer", {
    domain: str("Domain being transferred"),
  }),
  ns("transferUpdateChangeEPPCode", "Set or change the EPP/auth code on a pending transfer", {
    domain: str("Domain being transferred"),
    auth: str("New EPP / auth code"),
  }),
  ns(
    "transferUpdateResendAdminEmail",
    "Re-send the administrative transfer approval email",
    {
      domain: str("Domain being transferred"),
    },
  ),
  ns(
    "transferUpdateResubmitToRegistry",
    "Re-submit a stalled inbound transfer to the registry",
    {
      domain: str("Domain being transferred"),
    },
  ),
  ns(
    "retrieveAuthCode",
    "Email the EPP/auth code for a domain to the admin contact (needed to transfer away)",
    {
      domain: str("Domain in the account"),
    },
  ),
];
