import assert from "node:assert/strict";
import { test } from "node:test";
import { isPublicAddress, publicLookup, requestPublicUrl } from "../src/utils/publicNetwork";

test("only public addresses are accepted", () => {
  for (const address of ["8.8.8.8", "1.1.1.1", "172.32.0.1", "2606:4700:4700::1111", "::ffff:8.8.8.8"]) assert.equal(isPublicAddress(address), true, address);
  for (const address of [
    "127.0.0.1", "10.1.2.3", "172.16.0.1", "172.31.255.255", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "224.0.0.1",
    "::1", "::", "fe80::1", "fd00::1", "::ffff:127.0.0.1", "::ffff:7f00:1", "::ffff:a9fe:a9fe", "64:ff9b::7f00:1", "2002:7f00:1::", "not an address"
  ]) assert.equal(isPublicAddress(address), false, address);
});

test("private targets are refused before a connection is made", async () => {
  for (const url of [
    "http://127.0.0.1/", "http://localhost/", "http://[::1]/", "http://169.254.169.254/latest/meta-data/", "http://2130706433/", "http://0x7f.1/",
    "http://[::ffff:127.0.0.1]/"
  ]) await assert.rejects(requestPublicUrl(url), /private/, url);
  await assert.rejects(requestPublicUrl("http://example.com:22/"), /ports/);
  await assert.rejects(requestPublicUrl("ftp://example.com/"), /http/);
});

test("a name that points to a private address is refused", (_t, done) => {
  publicLookup("localhost", { all: true }, (error) => {
    assert.match(String(error?.message), /private/);
    done();
  });
});
