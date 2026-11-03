const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH,
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 960 },
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const url = process.env.PREVIEW_URL || "http://127.0.0.1:8765/";
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.locator(".entry-intro").waitFor();
    assert(await page.locator(".page").evaluate((el) => el.inert));
    assert.equal(
      await page.evaluate(() => document.body.style.overflow),
      "hidden",
    );
    await page.waitForTimeout(850);

    await page
      .locator(".entry-intro")
      .waitFor({ state: "detached", timeout: 6000 });
    assert.equal(await page.locator(".page").evaluate((el) => el.inert), false);
    assert.notEqual(
      await page.evaluate(() => document.body.style.overflow),
      "hidden",
    );
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.locator(".entry-intro").waitFor();
    await page.waitForTimeout(850);

    assert.equal(await page.locator(".intro-skip").count(), 0);
    assert.equal(await page.locator(".entry-intro button").count(), 0);
    await page
      .locator(".entry-intro")
      .waitFor({ state: "detached", timeout: 6000 });
    await page.locator("button.discover").click();
    await page.waitForFunction(() => scrollY > 250);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      ),
    );
    await page.goto(new URL("/apply", url).href, {
      waitUntil: "domcontentloaded",
    });
    await page.locator(".entry-intro").waitFor();
    assert.equal(
      await page.locator(".intro-context").textContent(),
      "ใบสมัครเข้าร่วมหลักสูตร",
    );
    assert(await page.locator(".application-page").evaluate((el) => el.inert));
    assert.equal(await page.locator(".entry-intro button").count(), 0);
    await page
      .locator(".entry-intro")
      .waitFor({ state: "detached", timeout: 6000 });
    assert.equal(
      await page.locator(".application-page").evaluate((el) => el.inert),
      false,
    );
    assert.notEqual(
      await page.evaluate(() => document.body.style.overflow),
      "hidden",
    );
    assert(
      await page.locator("h1").evaluate((el) => document.activeElement === el),
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await page.locator(".entry-intro").count(), 0);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.route("**/hero-background.jpg", (route) => route.abort());
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page
      .locator(".entry-intro")
      .waitFor({ state: "detached", timeout: 6000 });
    assert.equal(await page.locator(".page").evaluate((el) => el.inert), false);
    assert.deepEqual(errors, []);
    console.log({
      passed: true,
      autoExit: true,
      noEntryButton: true,
      applicationIntro: true,
      pageUnlocked: true,
      reducedMotionBypass: true,
      failedImageDoesNotBlock: true,
      mobileOverflow: false,
      errors,
    });
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
