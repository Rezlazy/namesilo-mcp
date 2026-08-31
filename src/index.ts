import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadConfig } from "./config.js";
import { NameSiloClient } from "./client.js";
import { registerAllTools } from "./register.js";
import { assertUniqueToolNames } from "./api/catalog.js";

const PACKAGE_VERSION = "0.1.1";

const SERVER_INSTRUCTIONS = `MCP wrapper for the NameSilo Domain API (https://www.namesilo.com/api-reference).

All operations are HTTPS GET. Auth uses NAMESILO_API_KEY. Successful replies use code 300.

Typical workflow:
1. checkRegisterAvailability / listDomains / getDomainInfo
2. contactList (or contactAdd) to get a contact_id
3. registerDomain / renewDomain / transferDomain — these spend account funds
4. dnsListRecords then dnsAddRecord / dnsUpdateRecord / dnsDeleteRecord
5. changeNameServers if the domain should not use NameSilo DNS

Money-moving tools: registerDomain, registerDomainDrop, renewDomain, transferDomain, addAccountFunds, bidAuction, buyNowAuction, marketplaceAddOrModifySale.

registerDomainDrop must use the batch API and is routed to /apibatch automatically.
For other high-volume jobs set NAMESILO_BATCH=true (https://www.namesilo.com/apibatch).`;

async function main(): Promise<void> {
  assertUniqueToolNames();
  const config = loadConfig();
  const client = new NameSiloClient(config);

  const server = new McpServer(
    {
      name: "namesilo-mcp",
      version: PACKAGE_VERSION,
    },
    {
      instructions: SERVER_INSTRUCTIONS,
    },
  );

  registerAllTools(server, client);

  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
