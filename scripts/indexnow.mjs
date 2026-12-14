#!/usr/bin/env node

/**
 * Tell IndexNow (Bing, Yandex and other participating engines) about URLs
 * on https://nairandco.in after they are live in production.
 *
 * The key file must already be deployed at:
 *   https://nairandco.in/16620afb661a045e3fa2d90c09c4dad1.txt
 *
 * Dry run (prints the payload, sends nothing):
 *   node scripts/indexnow.mjs
 *
 * Send (only after the production deploy, never against a preview host):
 *   node scripts/indexnow.mjs --send
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const host = "nairandco.in";
const key = "16620afb661a045e3fa2d90c09c4dad1";
const keyLocation = `https://${host}/${key}.txt`;
const endpoint = "https://api.indexnow.org/indexnow";

const urlList = [
  `https://${host}/`,
  `https://${host}/delaware-company-formation`,
  `https://${host}/luxembourg-company-formation`,
  `https://${host}/cross-border-structuring`,
  `https://${host}/entering-india`,
  `https://${host}/downloads/NairCo_Delaware_CCorp_Handbook.pdf`,
  `https://${host}/downloads/NairCo_Luxembourg_Company_Handbook.pdf`,
  `https://${host}/downloads/NairCo_SCOMET_Handbook.pdf`,
];

const here = dirname(fileURLToPath(import.meta.url));
const keyFile = join(here, "..", "public", `${key}.txt`);
const hosted = readFileSync(keyFile, "utf8").trim();

if (hosted !== key) {
  console.error(`Key file ${keyFile} does not contain the IndexNow key.`);
  process.exit(1);
}

const body = { host, key, keyLocation, urlList };

if (!process.argv.includes("--send")) {
  console.log(JSON.stringify(body, null, 2));
  console.log("\nDry run only. Nothing was sent. Re-run with --send after production is live.");
  process.exit(0);
}

const response = await fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});

const text = await response.text();
console.log(response.status, text);
if (!response.ok) process.exit(1);
