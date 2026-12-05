const assert = require("node:assert/strict");
const { test } = require("node:test");
const { chromium } = require("playwright");

const baseUrl = process.env.SITE_TEST_URL ?? "http://127.0.0.1:3000";

test("agency homepage supports navigation, scenario scrolling, and reduced motion", async () => {
  const browser = await chromium.launch({ executablePath: process.env.SITE_CHROMIUM_PATH });
  try {
    for (const [width, reducedMotion] of [[1440, "no-preference"], [390, "reduce"]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion });
      const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200);

      await page.getByRole("link", { name: "Founder", exact: true }).click({ timeout: 5000 });
      assert.equal(new URL(page.url()).hash, "#founder");
      const founder = page.getByRole("region", { name: "Meet Shalu Sharma" });
      assert.equal(await founder.isVisible(), true);
      assert.match(await founder.innerText(), /ISTQB/);
      assert.match(await founder.innerText(), /six to seven/);
      assert.match(await founder.getByRole("link", { name: "Discuss your software project" }).getAttribute("href"), /^mailto:/);

      assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior),
        reducedMotion === "reduce" ? "auto" : "smooth");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

      await page.getByRole("button", { name: "Next scenario" }).click();
      await page.waitForFunction(() => document.querySelector("#quality-scenarios").scrollLeft > 50);
      await page.getByRole("button", { name: "Previous scenario" }).click();
      await page.waitForFunction(() => document.querySelector("#quality-scenarios").scrollLeft < 2);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});
