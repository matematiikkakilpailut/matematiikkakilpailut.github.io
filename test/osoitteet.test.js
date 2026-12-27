import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = fileURLToPath(new URL("../_test-site/", import.meta.url));

test("sivukartassa ei ole html-päätteisiä osoitteita, jotka Cloudflare Pages uudelleenohjaisi", () => {
  const locit = readFileSync(path.join(SITE, "sitemap.xml"), "utf8").match(/<loc>[^<]*/g);
  assert.ok(locit.length > 0);
  assert.deepEqual(locit.filter((loc) => loc.endsWith(".html")), []);
});

test("canonical- ja og:url-osoitteissa ei ole html-päätettä", () => {
  const virheet = readdirSync(SITE, { recursive: true })
    .filter((tiedosto) => tiedosto.endsWith(".html"))
    .filter((tiedosto) =>
      /<link rel="canonical" href="[^"]*\.html"|<meta property="og:url" content="[^"]*\.html"/.test(
        readFileSync(path.join(SITE, tiedosto), "utf8"),
      ));
  assert.deepEqual(virheet, []);
});
