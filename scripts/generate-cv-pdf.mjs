/**
 * Renders a local PDF of /resume for print layout checks.
 * The site serves Alireza's supplied CV from public/.
 */
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { setTimeout as delay } from "node:timers/promises";

import { chromium } from "@playwright/test";

const PORT = Number(process.env.CV_PORT ?? 3410);
const ORIGIN = `http://127.0.0.1:${PORT}`;
const OUTPUT = "out/alireza-akbarzadeh-print-preview.pdf";
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

/** Poll until the server answers, rather than guessing at a sleep duration. */
async function waitForServer(url, timeoutMs = 90_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // not up yet
    }
    await delay(400);
  }
  throw new Error(`Server did not become ready at ${url} within ${timeoutMs}ms`);
}

const server = spawn(
  process.execPath,
  [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"],
  { stdio: "ignore" }
);

let browser;
try {
  await waitForServer(`${ORIGIN}/resume`);

  browser = await chromium.launch(
    process.env.CV_CHROMIUM ? { executablePath: process.env.CV_CHROMIUM } : {}
  );

  // page.pdf() never fires beforeprint, so the runtime theme swap that covers
  // a human hitting Print does not apply here. Seed the stored preference
  // instead, so the document renders light from first paint.
  const context = await browser.newContext({ colorScheme: "light" });
  await context.addInitScript(() => {
    try {
      localStorage.setItem("theme", "light");
    } catch {
      // Storage disabled — the print stylesheet still handles the content box.
    }
  });
  const page = await context.newPage();

  // Light explicitly: the print stylesheet already forces a light surface, but
  // asking for it here means the PDF is never at the mercy of whatever theme
  // the automation profile happened to default to.
  await page.emulateMedia({ media: "print", colorScheme: "light" });
  await page.goto(`${ORIGIN}/resume`, { waitUntil: "networkidle" });

  const pdf = await page.pdf({
    format: "A4",
    printBackground: true,
    // The @page rule in globals.css sets the real margins; zero here so the two
    // do not stack into an oversized gutter.
    margin: { top: "0", right: "0", bottom: "0", left: "0" },
  });

  await mkdir("out", { recursive: true });
  await writeFile(OUTPUT, pdf);

  console.log(`Wrote ${OUTPUT} (${(pdf.length / 1024).toFixed(0)} KB)`);
} finally {
  await browser?.close();
  server.kill();
}
