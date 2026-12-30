import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import { BlockList, isIP, type LookupFunction } from "node:net";

/**
 * Connections to addresses that visitors type in. Only public addresses are allowed, so nobody can
 * use our checkers to reach the server itself, its private network or the cloud metadata service.
 */

const blocked = new BlockList();
for (const [network, prefix] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15],
  ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4]
] as const) blocked.addSubnet(network, prefix, "ipv4");
for (const [network, prefix] of [
  // The 64:ff9b and 2002 ranges wrap IPv4 addresses, which could be private ones.
  ["::", 96], ["64:ff9b::", 96], ["64:ff9b:1::", 48], ["100::", 64], ["2001::", 32], ["2001:db8::", 32], ["2002::", 16],
  ["fc00::", 7], ["fe80::", 10], ["ff00::", 8]
] as const) blocked.addSubnet(network, prefix, "ipv6");

export class PrivateAddressError extends Error {
  constructor() {
    super("This address is private or not reachable from the internet, so it cannot be checked.");
  }
}

export function isPublicAddress(address: string) {
  const version = isIP(address);
  if (!version) return false;
  // Covers ::ffff:127.0.0.1 and its hexadecimal form ::ffff:7f00:1.
  const mapped = /^::ffff:(?:(\d+\.\d+\.\d+\.\d+)|([0-9a-f]{1,4}):([0-9a-f]{1,4}))$/i.exec(address);
  if (mapped) {
    const high = parseInt(mapped[2], 16);
    const low = parseInt(mapped[3], 16);
    return isPublicAddress(mapped[1] || `${high >> 8}.${high & 255}.${low >> 8}.${low & 255}`);
  }
  return !blocked.check(address, version === 6 ? "ipv6" : "ipv4");
}

/**
 * Checks the address that the connection really uses. Resolving the name first and connecting
 * later would leave a gap in which the DNS answer can change.
 */
export const publicLookup: LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { ...options, all: true }, (error, addresses) => {
    if (error) return callback(error, "", 0);
    if (!addresses.length || !addresses.every((item) => isPublicAddress(item.address))) return callback(new PrivateAddressError(), "", 0);
    if (options.all) return callback(null, addresses);
    return callback(null, addresses[0].address, addresses[0].family);
  });
};

/** Node does not look up IP addresses, so they are checked here. */
export function assertPublicHost(hostname: string) {
  const host = hostname.replace(/^\[|\]$/g, "");
  if (isIP(host) && !isPublicAddress(host)) throw new PrivateAddressError();
}

const ALLOWED_PORTS = new Set(["", "80", "443", "8080", "8443"]);

/** Requests a page and returns its status and headers. The page itself is not downloaded. */
export async function requestPublicUrl(address: string, { timeoutMs = 10_000, maxRedirects = 5 } = {}) {
  const deadline = AbortSignal.timeout(timeoutMs);
  let url = new URL(address);

  for (let step = 0; ; step += 1) {
    if (!/^https?:$/.test(url.protocol)) throw new Error("Only http and https addresses can be checked.");
    if (!ALLOWED_PORTS.has(url.port)) throw new Error("Only the ports 80, 443, 8080 and 8443 can be checked.");
    assertPublicHost(url.hostname);

    const response = await new Promise<{ status: number; headers: http.IncomingHttpHeaders }>((resolve, reject) => {
      const request = (url.protocol === "https:" ? https : http).get(
        url,
        {
          lookup: publicLookup,
          signal: deadline,
          agent: false,
          headers: { "User-Agent": "Mozilla/5.0 (compatible; SmallDevTool/1.0; +https://www.smalldevtool.com)", Accept: "*/*" }
        },
        (message) => {
          resolve({ status: message.statusCode || 0, headers: message.headers });
          message.destroy();
        }
      );
      request.on("error", (error) => reject(deadline.aborted ? new Error("The website did not answer within 10 seconds.") : error));
    });

    const location = response.headers.location;
    if (response.status < 300 || response.status >= 400 || !location) return { ...response, url: url.href };
    if (step >= maxRedirects) throw new Error("Too many redirects.");
    url = new URL(location, url);
  }
}
