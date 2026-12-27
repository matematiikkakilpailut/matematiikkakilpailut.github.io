import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { julkinenOsoite } from "../.eleventy.js";

// IndexNow-avain on julkinen: hakukone vertaa sitä sivuston juuren tiedostoon <avain>.txt.
export const AVAIN = "86129da704918c1203d50d371cd2e3bf";
const RAJAPINTA = "https://api.indexnow.org/indexnow";
const { base_url: SIVUSTO } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

export function ilmoitettavatPolut(diff, sivut) {
  const indeksoitavat = new Map(
    sivut
      .filter(({ content }) => !/<meta name="robots" content="[^"]*noindex/.test(content))
      .map(({ inputPath, url }) => [inputPath.replace(/^\.\//, ""), julkinenOsoite(url)]),
  );
  const polut = new Set();
  for (const rivi of diff.split("\n").filter(Boolean)) {
    const [tila, tiedosto] = rivi.split("\t");
    if (indeksoitavat.has(tiedosto)) polut.add(indeksoitavat.get(tiedosto));
    if (tila === "A" && /^uutiset\/.*\.md$/.test(tiedosto)) polut.add("/").add("/uutiset/");
    if (tiedosto === "_data/aikataulu.yaml") polut.add("/aikataulu/");
  }
  return [...polut].sort();
}

export const pyynto = (polut) => ({
  host: new URL(SIVUSTO).host,
  key: AVAIN,
  urlList: polut.map((polku) => SIVUSTO + polku),
});

const aja = (komento, ...argumentit) =>
  execFileSync(komento, argumentit, {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
    stdio: ["ignore", "pipe", "inherit"],
  });

async function ilmoita(polut) {
  const vastaus = await fetch(RAJAPINTA, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(pyynto(polut)),
    signal: AbortSignal.timeout(30_000),
  });
  console.log(`IndexNow: ${vastaus.status} ${vastaus.statusText}`);
  if (!vastaus.ok) throw new Error(await vastaus.text());
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [edellinen, lippu] = process.argv.slice(2);
  const diff = aja("git", "-c", "core.quotePath=false", "diff", "--name-status", "--no-renames", edellinen, "HEAD");
  const sivut = JSON.parse(aja("npx", "eleventy", "--to=json", "--quiet"));
  const polut = ilmoitettavatPolut(diff, sivut);
  console.log(polut.length ? polut.join("\n") : "Ei ilmoitettavia sivuja.");
  if (polut.length && lippu === "--laheta") await ilmoita(polut);
}
