import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { AVAIN, ilmoitettavatPolut, pyynto } from "../ci/indexnow.js";

const sivut = [
  { inputPath: "./index.md", url: "/", content: "" },
  { inputPath: "./aikataulu/index.md", url: "/aikataulu/", content: "" },
  { inputPath: "./uutiset/index.njk", url: "/uutiset/", content: "" },
  { inputPath: "./uutiset/2026-12-27-uutinen.md", url: "/uutiset/2026-12-27-uutinen.html", content: "" },
  { inputPath: "./IMO/index.md", url: "/IMO/", content: "" },
  { inputPath: "./404.md", url: "/404.html", content: '<meta name="robots" content="noindex,follow">' },
];

const polut = (diff) => ilmoitettavatPolut(diff, sivut);

test("lisätystä uutisesta ilmoitetaan myös etusivu ja uutissivu", () => {
  assert.deepEqual(polut("A\tuutiset/2026-12-27-uutinen.md\n"), ["/", "/uutiset/", "/uutiset/2026-12-27-uutinen"]);
});

test("muokatusta uutisesta ilmoitetaan vain uutinen", () => {
  assert.deepEqual(polut("M\tuutiset/2026-12-27-uutinen.md\n"), ["/uutiset/2026-12-27-uutinen"]);
});

test("aikataulun datasta ilmoitetaan aikataulusivu", () => {
  assert.deepEqual(polut("M\t_data/aikataulu.yaml\n"), ["/aikataulu/"]);
});

test("muuttunut sivu ilmoitetaan kerran", () => {
  assert.deepEqual(polut("M\tIMO/index.md\nM\taikataulu/index.md\nM\t_data/aikataulu.yaml\n"), ["/IMO/", "/aikataulu/"]);
});

test("muita tiedostoja, poistettuja sivuja ja noindex-sivuja ei ilmoiteta", () => {
  assert.deepEqual(polut("M\tcss/tyyli.css\nD\tuutiset/2026-12-13-poistettu.md\nM\t404.md\n"), []);
});

test("pyynnössä on isäntä, avain ja täydet osoitteet", () => {
  assert.deepEqual(pyynto(["/", "/IMO/"]), {
    host: "matematiikkakilpailut.fi",
    key: AVAIN,
    urlList: ["https://matematiikkakilpailut.fi/", "https://matematiikkakilpailut.fi/IMO/"],
  });
});

test("avaintiedosto julkaistaan sivuston juuressa", () => {
  const julkaistu = new URL(`../_test-site/${AVAIN}.txt`, import.meta.url);
  assert.equal(readFileSync(julkaistu, "utf8").trim(), AVAIN);
});
