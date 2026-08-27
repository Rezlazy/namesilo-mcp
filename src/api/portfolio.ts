import type { EndpointDef } from "../types.js";
import { str, strList } from "../types.js";
import { ns } from "./helpers.js";

export const portfolioEndpoints: EndpointDef[] = [
  ns("portfolioList", "List portfolios in the account"),
  ns("portfolioAdd", "Create a portfolio", {
    portfolio: str("Portfolio name"),
  }),
  ns("portfolioDelete", "Delete a portfolio", {
    portfolio: str("Portfolio name"),
  }),
  ns("portfolioDomainAssociate", "Assign up to 200 domains to a portfolio", {
    portfolio: str("Portfolio name"),
    domains: strList("Domain(s) to assign (comma-separated or array, max 200)"),
  }),
];
