import type { EndpointDef } from "../types.js";
import { enumStr, num, str } from "../types.js";
import { ns } from "./helpers.js";

export const dnsEndpoints: EndpointDef[] = [
  ns("dnsListRecords", "List DNS resource records for a domain (NameSilo DNS)", {
    domain: str("Domain"),
  }),
  ns("dnsAddRecord", "Add a DNS resource record", {
    domain: str("Domain"),
    rrtype: enumStr(
      ["A", "AAAA", "CNAME", "MX", "TXT", "SRV", "CAA", "NS"],
      "Record type",
    ),
    rrhost: str("Host / subdomain (empty or @ for the apex)"),
    rrvalue: str("Record value (IP, hostname, or text)"),
    rrdistance: num("MX/SRV priority (distance)", true),
    rrttl: num("TTL in seconds (NameSilo default is often 7207)", true),
  }),
  ns("dnsUpdateRecord", "Update an existing DNS resource record", {
    domain: str("Domain"),
    rrid: str("Record ID from dnsListRecords"),
    rrhost: str("Host / subdomain"),
    rrvalue: str("Record value"),
    rrdistance: num("MX/SRV priority (distance)", true),
    rrttl: num("TTL in seconds", true),
  }),
  ns("dnsDeleteRecord", "Delete a DNS resource record", {
    domain: str("Domain"),
    rrid: str("Record ID from dnsListRecords"),
  }),
  ns("dnsSecListRecords", "List DS (DNSSEC) records for a domain", {
    domain: str("Domain"),
  }),
  ns("dnsSecAddRecord", "Add a DS (DNSSEC) record", {
    domain: str("Domain"),
    digest: str("DS digest"),
    keyTag: str("Key tag"),
    digestType: str("Digest type (e.g. 1 SHA-1, 2 SHA-256)"),
    alg: str("DNSKEY algorithm"),
  }),
  ns("dnsSecDeleteRecord", "Delete a DS (DNSSEC) record", {
    domain: str("Domain"),
    digest: str("DS digest"),
    keyTag: str("Key tag"),
    digestType: str("Digest type"),
    alg: str("DNSKEY algorithm"),
  }),
];
