import { describe, expect, it, vi } from "vitest";
import { catalog, assertUniqueToolNames } from "../src/api/catalog.js";
import {
  NameSiloClient,
  NameSiloApiError,
  buildQuery,
  redactKey,
} from "../src/client.js";
import { executeEndpoint, mapArgs } from "../src/execute.js";
import { loadConfig } from "../src/config.js";

describe("catalog", () => {
  it("has unique tool names", () => {
    expect(() => assertUniqueToolNames()).not.toThrow();
  });

  it("covers NameSilo Domain API operations", () => {
    expect(catalog.length).toBe(67);
  });

  it("uses the API operation name as the tool name", () => {
    for (const def of catalog) {
      expect(def.name).toBe(def.operation);
    }
  });

  it("sends registerDomainDrop to the batch API", () => {
    const def = catalog.find((d) => d.name === "registerDomainDrop");
    expect(def?.batch).toBe(true);
  });
});

describe("loadConfig", () => {
  it("requires NAMESILO_API_KEY", () => {
    expect(() => loadConfig({})).toThrow(/NAMESILO_API_KEY/);
  });

  it("defaults to the live API", () => {
    const c = loadConfig({ NAMESILO_API_KEY: "abc" });
    expect(c.apiKey).toBe("abc");
    expect(c.apiUrl).toBe("https://www.namesilo.com/api");
    expect(c.batchUrl).toBe("https://www.namesilo.com/apibatch");
  });

  it("switches to sandbox URLs", () => {
    const c = loadConfig({
      NAMESILO_API_KEY: "abc",
      NAMESILO_SANDBOX: "true",
    });
    expect(c.apiUrl).toBe("https://sandbox.namesilo.com/api");
    expect(c.batchUrl).toBe("https://sandbox.namesilo.com/apibatch");
  });

  it("uses the batch base when NAMESILO_BATCH is set", () => {
    const c = loadConfig({
      NAMESILO_API_KEY: "abc",
      NAMESILO_BATCH: "1",
    });
    expect(c.apiUrl).toBe("https://www.namesilo.com/apibatch");
  });
});

describe("buildQuery / redactKey", () => {
  it("always sends version, type, and key", () => {
    const q = buildQuery("secret", { domain: "example.com" });
    expect(q).toContain("version=1");
    expect(q).toContain("type=json");
    expect(q).toContain("key=secret");
    expect(q).toContain("domain=example.com");
  });

  it("redacts the API key in URLs", () => {
    expect(
      redactKey(
        "https://www.namesilo.com/api/listDomains?version=1&type=json&key=supersecret",
      ),
    ).toBe(
      "https://www.namesilo.com/api/listDomains?version=1&type=json&key=REDACTED",
    );
  });
});

describe("mapArgs", () => {
  it("expands nameservers[] into ns1..nsN", () => {
    const def = catalog.find((d) => d.name === "changeNameServers")!;
    expect(
      mapArgs(def, {
        domain: "example.com",
        nameservers: ["ns1.example.net", "ns2.example.net"],
      }),
    ).toEqual({
      domain: "example.com",
      ns1: "ns1.example.net",
      ns2: "ns2.example.net",
    });
  });

  it("joins domain arrays for changeNameServers", () => {
    const def = catalog.find((d) => d.name === "changeNameServers")!;
    expect(
      mapArgs(def, {
        domain: ["a.com", "b.com"],
        ns1: "ns1.example.net",
        ns2: "ns2.example.net",
      }).domain,
    ).toBe("a.com,b.com");
  });
});

describe("NameSiloClient", () => {
  const config = {
    apiKey: "secret-key",
    apiUrl: "https://www.namesilo.com/api",
    batchUrl: "https://www.namesilo.com/apibatch",
  };

  it("unwraps a successful reply", async () => {
    const fetchFn = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            request: { operation: "listDomains" },
            reply: { code: 300, detail: "success", domains: ["a.com"] },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
    );
    const client = new NameSiloClient(config, fetchFn as unknown as typeof fetch);
    const result = await client.request("listDomains");
    expect(result).toEqual({
      code: 300,
      detail: "success",
      domains: ["a.com"],
    });

    const url = String((fetchFn.mock.calls[0] as unknown as [string])[0]);
    expect(url).toContain("/api/listDomains?");
    expect(url).toContain("key=secret-key");
    expect(url).toContain("type=json");
  });

  it("treats already-locked as success", async () => {
    const fetchFn = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            reply: { code: 252, detail: "Domain is already Locked" },
          }),
          { status: 200 },
        ),
    );
    const client = new NameSiloClient(config, fetchFn as unknown as typeof fetch);
    await expect(client.request("domainLock", { domain: "a.com" })).resolves.toMatchObject({
      code: 252,
    });
  });

  it("maps API error codes to NameSiloApiError without leaking the key", async () => {
    const fetchFn = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            reply: { code: 110, detail: "Invalid API Key" },
          }),
          { status: 200 },
        ),
    );
    const client = new NameSiloClient(config, fetchFn as unknown as typeof fetch);
    await expect(client.request("listDomains")).rejects.toBeInstanceOf(
      NameSiloApiError,
    );
    try {
      await client.request("listDomains");
    } catch (err) {
      const e = err as NameSiloApiError;
      expect(e.message).toContain("110");
      expect(e.url).toContain("key=REDACTED");
      expect(e.url).not.toContain("secret-key");
    }
  });

  it("uses the batch host for registerDomainDrop", async () => {
    const fetchFn = vi.fn(
      async () =>
        new Response(
          JSON.stringify({ reply: { code: 300, detail: "success" } }),
          { status: 200 },
        ),
    );
    const client = new NameSiloClient(config, fetchFn as unknown as typeof fetch);
    const def = catalog.find((d) => d.name === "registerDomainDrop")!;
    await executeEndpoint(client, def, { domain: "drop.com", years: 1 });
    const url = String((fetchFn.mock.calls[0] as unknown as [string])[0]);
    expect(url).toContain("https://www.namesilo.com/apibatch/registerDomainDrop");
  });
});

describe("executeEndpoint", () => {
  it("serializes dnsAddRecord query params", async () => {
    const fetchFn = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            reply: { code: 300, detail: "success", record_id: "abc" },
          }),
          { status: 200 },
        ),
    );
    const client = new NameSiloClient(
      {
        apiKey: "k",
        apiUrl: "https://www.namesilo.com/api",
        batchUrl: "https://www.namesilo.com/apibatch",
      },
      fetchFn as unknown as typeof fetch,
    );
    const def = catalog.find((d) => d.name === "dnsAddRecord")!;
    await executeEndpoint(client, def, {
      domain: "example.com",
      rrtype: "A",
      rrhost: "www",
      rrvalue: "192.0.2.1",
      rrttl: 3600,
    });
    const url = String((fetchFn.mock.calls[0] as unknown as [string])[0]);
    expect(url).toContain("domain=example.com");
    expect(url).toContain("rrtype=A");
    expect(url).toContain("rrhost=www");
    expect(url).toContain("rrvalue=192.0.2.1");
    expect(url).toContain("rrttl=3600");
  });
});
