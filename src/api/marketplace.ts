import type { EndpointDef } from "../types.js";
import { num, str } from "../types.js";
import { ns } from "./helpers.js";

export const marketplaceEndpoints: EndpointDef[] = [
  ns(
    "marketplaceActiveSalesOverview",
    "List your active NameSilo Marketplace listings",
  ),
  ns(
    "marketplaceAddOrModifySale",
    "Create, update, or cancel a Marketplace sale for a domain you own",
    {
      domain: str("Domain to list"),
      action: str("Sale action, typically add or modify"),
      sale_type: str("Sale type, e.g. auction or Offer/Counter"),
      reserve: str("Reserve price", true),
      show_reserve: num("1 to show reserve publicly", true),
      buy_now: str("Buy-now price", true),
      payment_plan_offered: num("1 to offer a payment plan", true),
      payment_plan_months: num("Payment-plan length in months", true),
      payment_plan_down_payment: str("Payment-plan down payment", true),
      end_date: str("Sale end date", true),
      end_date_use_maximum: num("1 to use the maximum allowed end date", true),
      notify_buyers: num("1 to notify matching buyers", true),
      category1: str("Marketplace category", true),
      description: str("Listing description", true),
      use_for_sale_landing_page: num("1 to use a for-sale landing page", true),
      mp_use_our_nameservers: num("1 to use NameSilo nameservers for the sale page", true),
      password: str("Optional listing password", true),
      cancel_sale: num("1 to cancel the sale", true),
    },
  ),
  ns(
    "marketplaceLandingPageUpdate",
    "Update the Marketplace for-sale landing page for a domain",
    {
      domain: str("Domain"),
      mp_template: num("Landing-page template ID", true),
      mp_bgcolor: str("Background color hex without #", true),
      mp_textcolor: str("Text color hex without #", true),
      mp_show_buy_now: num("1 to show buy-now", true),
      mp_show_more_info: num("1 to show more-info", true),
      mp_show_renewal_price: num("1 to show renewal price", true),
      mp_show_other_for_sale: num("1 to show other listings", true),
      mp_other_domain_links: str("Other for-sale domain links", true),
      mp_message: str("Custom landing-page message", true),
    },
  ),
];
