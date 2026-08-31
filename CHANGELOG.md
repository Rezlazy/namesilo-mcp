# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2026-08-31

### Added

- `prepare` script so `npx github:Rezlazy/namesilo-mcp` builds `dist` on install
- README example for installing the MCP server from GitHub

## [0.1.0] - 2026-08-27

### Added

- Initial MCP server for the [NameSilo Domain API](https://www.namesilo.com/api-reference)
- **67 MCP tools** covering the public Domain API:
  - Domains: `checkRegisterAvailability`, `registerDomain`, `registerDomainDrop`, `renewDomain`, `listDomains`, `getDomainInfo`, `addAutoRenewal`, `removeAutoRenewal`, `domainLock`, `domainUnlock`, `domainPush`, `whoisInfo`, `listExpiringDomains`, `countExpiringDomains`, `getPrices`
  - Transfers: `checkTransferAvailability`, `transferDomain`, `checkTransferStatus`, `transferUpdateChangeEPPCode`, `transferUpdateResendAdminEmail`, `transferUpdateResubmitToRegistry`, `retrieveAuthCode`
  - Contacts: `contactList`, `contactAdd`, `contactUpdate`, `contactDelete`, `contactDomainAssociate`
  - DNS & DNSSEC: `dnsListRecords`, `dnsAddRecord`, `dnsUpdateRecord`, `dnsDeleteRecord`, `dnsSecListRecords`, `dnsSecAddRecord`, `dnsSecDeleteRecord`
  - Nameservers: `changeNameServers`, `listRegisteredNameServers`, `addRegisteredNameServer`, `modifyRegisteredNameServer`, `deleteRegisteredNameServer`
  - Privacy: `addPrivacy`, `removePrivacy`
  - Forwarding: `domainForward`, `domainForwardSubDomain`, `domainForwardSubDomainDelete`
  - Email: `listEmailForwards`, `configureEmailForward`, `deleteEmailForward`, `registrantVerificationStatus`, `emailVerification`
  - Portfolios: `portfolioList`, `portfolioAdd`, `portfolioDelete`, `portfolioDomainAssociate`
  - Account: `getAccountBalance`, `addAccountFunds`, `listOrders`, `orderDetails`
  - Marketplace: `marketplaceActiveSalesOverview`, `marketplaceAddOrModifySale`, `marketplaceLandingPageUpdate`
  - Auctions: `listAuctions`, `viewAuction`, `viewAuctions`, `viewAuctionHistory`, `watchAuction`, `bidAuction`, `buyNowAuction`
- stdio MCP transport (Cursor, Claude Desktop, and other MCP clients)
- API key auth via `NAMESILO_API_KEY`, with optional sandbox (`NAMESILO_SANDBOX`) and batch (`NAMESILO_BATCH`) bases
- `registerDomainDrop` always routed to `/apibatch`
- Catalog-based tool registration with Zod parameter validation
- Convenience args: `nameservers[]` → `ns1`–`ns13`, domain lists as arrays or CSV
- Server instructions for MCP clients (availability → contacts → register → DNS)
- README with Cursor setup, env vars, workflow, and tool list
- Vitest test suite (17 tests)

[0.1.1]: https://github.com/Rezlazy/namesilo-mcp/releases/tag/v0.1.1
[0.1.0]: https://github.com/Rezlazy/namesilo-mcp/releases/tag/v0.1.0
