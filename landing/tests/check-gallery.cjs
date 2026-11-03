const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH,
  });
  try {
    const base = process.env.PREVIEW_URL || "http://127.0.0.1:8765/";
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(base, { waitUntil: "networkidle" });
    await page
      .locator(".entry-intro")
      .waitFor({ state: "detached", timeout: 7000 });
    assert.deepEqual(
      await page
        .locator(".archive-photo-button")
        .evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
      ["/gallery", "/gallery"],
    );
    await page.locator(".archive-photo-button").first().click();
    await page.waitForURL("**/gallery");
    assert.equal(await page.evaluate(() => scrollY), 0);
    assert.equal(
      await page
        .locator(".gallery-hero h1")
        .evaluate((el) => getComputedStyle(el).animationName),
      "gallery-copy-enter",
    );
    await page.waitForTimeout(1400);
    if (!process.env.PREVIEW_URL)
      await page.screenshot({ path: "/tmp/chinthai-gallery-opening.png" });
    await page.waitForFunction(() =>
      [...document.querySelectorAll("main .gallery-photo img")].every(
        (image) => image.complete && image.naturalWidth > 0,
      ),
    );
    const drift = page.locator(".gallery-wide .gallery-image-drift");
    await page.locator(".gallery-wide").evaluate((el) =>
      scrollTo({
        top: el.getBoundingClientRect().top + scrollY - innerHeight / 4,
        behavior: "instant",
      }),
    );
    await page.waitForTimeout(100);
    const before = await drift.evaluate((el) =>
      parseFloat(el.style.getPropertyValue("--section-shift")),
    );
    await page.evaluate(() => scrollBy({ top: 120, behavior: "instant" }));
    await page.waitForTimeout(100);
    const after = await drift.evaluate((el) =>
      parseFloat(el.style.getPropertyValue("--section-shift")),
    );
    assert(Math.abs(after - before) > 5);
    assert(
      await page
        .locator(".gallery-photo")
        .evaluateAll((elements) =>
          elements.every((el) => getComputedStyle(el).clipPath === "none"),
        ),
    );
    assert(
      await page
        .locator(".gallery-image figcaption")
        .evaluateAll((elements) =>
          elements.every((el) => getComputedStyle(el).opacity === "1"),
        ),
    );
    assert.equal(
      await page
        .locator(".gallery-opening")
        .evaluate((el) => getComputedStyle(el).animationName),
      "none",
    );
    assert.equal(
      await page
        .locator(".gallery-offset")
        .first()
        .locator("[data-scroll-image]")
        .count(),
      0,
    );
    const counter = page.locator('[data-parallax-speed="-0.06"]');
    await counter.evaluate((el) =>
      scrollTo({
        top:
          el.parentElement.getBoundingClientRect().top +
          scrollY -
          innerHeight / 4,
        behavior: "instant",
      }),
    );
    await page.waitForTimeout(100);
    const counterBefore = await counter.evaluate((el) =>
      parseFloat(el.style.getPropertyValue("--section-shift")),
    );
    await page.evaluate(() => scrollBy({ top: 120, behavior: "instant" }));
    await page.waitForTimeout(100);
    const counterAfter = await counter.evaluate((el) =>
      parseFloat(el.style.getPropertyValue("--section-shift")),
    );
    assert(counterAfter < counterBefore);
    await page.locator(".gallery-story").evaluate((el) =>
      scrollTo({
        top: el.getBoundingClientRect().top + scrollY - innerHeight / 2,
        behavior: "instant",
      }),
    );
    await page.waitForTimeout(100);
    const progress = await page
      .locator(".gallery-story p")
      .evaluate((el) =>
        Number(el.style.getPropertyValue("--reading-progress")),
      );
    assert(progress > 0 && progress < 1);
    if (!process.env.PREVIEW_URL)
      await page.screenshot({ path: "/tmp/chinthai-gallery-story.png" });
    await page.locator(".gallery-wide .gallery-photo").click();
    assert(await page.locator(".gallery-viewer").evaluate((el) => el.open));
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Escape");
    assert.equal(
      await page.locator(".gallery-viewer").evaluate((el) => el.open),
      false,
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(100);
    assert.equal(
      await drift.evaluate((el) => getComputedStyle(el).transform),
      "none",
    );
    assert.equal(
      await page
        .locator(".gallery-hero h1")
        .evaluate((el) => getComputedStyle(el).animationName),
      "none",
    );
    assert.equal(
      await page
        .locator(".gallery-offset .gallery-photo")
        .first()
        .evaluate((el) => getComputedStyle(el).clipPath),
      "none",
    );
    const sizes = [];
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth === innerWidth,
        ),
      );
      sizes.push(width);
      if (width === 390 && !process.env.PREVIEW_URL) {
        await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await page.screenshot({ path: "/tmp/chinthai-gallery-mobile.png" });
      }
    }
    assert.equal(await page.locator("main .gallery-image").count(), 8);
    assert.equal(
      await page.locator(".gallery-posters [data-scroll-image]").count(),
      0,
    );
    assert.deepEqual(errors, []);
    console.log({
      passed: true,
      startsAtTop: true,
      entryMotion: true,
      parallax: { before, after, counterBefore, counterAfter },
      imagesNeverMasked: true,
      storyProgress: progress,
      lightbox: true,
      reducedMotion: true,
      noOverflowAt: sizes,
      errors,
    });
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
