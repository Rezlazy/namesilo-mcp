import type { EndpointDef } from "../types.js";
import { num, str, strList } from "../types.js";
import { ns } from "./helpers.js";

export const auctionEndpoints: EndpointDef[] = [
  ns("listAuctions", "Search NameSilo expired-domain auctions", {
    domainId: str("Filter by auction domain ID", true),
    domainName: str("Filter by domain name", true),
    typeId: str("Auction type ID", true),
    statusId: str("Auction status ID", true),
    buyNow: str("Filter listings that have buy-now", true),
    minCurrentBid: str("Minimum current bid", true),
    maxCurrentBid: str("Maximum current bid", true),
    orderBy: str("Sort field", true),
    orderType: str("Sort direction, e.g. asc or desc", true),
    page: num("Page number", true),
    pageSize: num("Page size", true),
    watchlist: str("Filter to watched auctions", true),
  }),
  ns("viewAuction", "Get details for a single auction", {
    auctionId: str("Auction ID"),
  }),
  ns("viewAuctions", "Get details for multiple auctions", {
    auctionIds: strList("Auction ID(s) (array or comma-separated)"),
  }),
  ns("viewAuctionHistory", "Get bid history for an auction", {
    auctionId: str("Auction ID"),
  }),
  ns("watchAuction", "Watch or unwatch an auction", {
    auctionId: str("Auction ID"),
    watch: str("Watch flag, typically 1 to watch and 0 to unwatch"),
  }),
  ns("bidAuction", "Place a bid on an auction. Spends / commits funds.", {
    auctionId: str("Auction ID"),
    bid: str("Bid amount"),
    proxyBid: str("Optional proxy/max bid", true),
  }),
  ns("buyNowAuction", "Buy an auction listing at the buy-now price. Spends funds.", {
    auctionId: str("Auction ID"),
  }),
];
