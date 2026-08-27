import type { EndpointDef } from "../types.js";
import { num, str } from "../types.js";
import { ns } from "./helpers.js";

export const accountEndpoints: EndpointDef[] = [
  ns("getAccountBalance", "Get current NameSilo account funds balance"),
  ns("addAccountFunds", "Charge a verified card profile and add funds to the account", {
    amount: str("Amount to add, e.g. 25.00"),
    payment_id: str("Verified credit-card profile ID"),
  }),
  ns("listOrders", "List account order history"),
  ns("orderDetails", "Get line items for a single order", {
    order_number: num("Order number from listOrders"),
  }),
];
