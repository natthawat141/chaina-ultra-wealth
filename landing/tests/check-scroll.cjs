const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH,
  });
  const page = await browser.newPage({
    viewport: { width: 1600, height: 900 },
    deviceScaleFactor: 1,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
  });
  await page.goto(process.env.PREVIEW_URL || "http://127.0.0.1:8765/", {
    waitUntil: "networkidle",
  });
  await page.evaluate(() => document.fonts.ready);
  const checks = {};
  checks.pageScrolls = await page.evaluate(
    () => document.documentElement.scrollHeight > innerHeight * 2.5,
  );
  checks.headerClearAtTop = await page
    .locator(".masthead")
    .evaluate((h) => !h.classList.contains("is-scrolled"));

  await page.evaluate(() => window.scrollTo(0, 360));
  await page.waitForFunction(() =>
    document.querySelector(".masthead").classList.contains("is-scrolled"),
  );
  checks.headerFixed = await page
    .locator(".masthead")
    .evaluate((h) => Math.abs(h.getBoundingClientRect().top) < 1);
  checks.heroParallax = await page
    .locator(".hero")
    .evaluate(
      (h) => parseFloat(h.style.getPropertyValue("--scroll-shift")) > 50,
    );
  await page.locator(".image-panels").scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () =>
      parseFloat(
        document
          .querySelector("[data-scroll-image]")
          .style.getPropertyValue("--section-shift"),
      ) !== 0,
  );
  const before = await page
    .locator("[data-scroll-image]")
    .first()
    .evaluate((el) => el.style.getPropertyValue("--section-shift"));
  await page.evaluate(() => window.scrollBy(0, 160));
  await page.waitForFunction(
    (previous) =>
      document
        .querySelector("[data-scroll-image]")
        .style.getPropertyValue("--section-shift") !== previous,
    before,
  );
  checks.panelParallax = true;

  await page.locator(".back-to-top").click();
  await page.waitForFunction(() => scrollY < 2);
  checks.backToTop = true;
  await page.locator(".motion-toggle").click();
  await page.evaluate(() => window.scrollTo(0, 350));
  await page.waitForFunction(
    () =>
      document
        .querySelector(".hero")
        .style.getPropertyValue("--scroll-shift") === "0px",
  );
  checks.pauseStopsParallax = true;
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".image-panels").scrollIntoViewIfNeeded();
  checks.mobileNoOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth === innerWidth,
  );
  checks.mobileStacked = await page
    .locator(".image-panel")
    .evaluateAll(
      (items) =>
        Math.abs(
          items[0].getBoundingClientRect().left -
            items[1].getBoundingClientRect().left,
        ) < 1 &&
        items[1].getBoundingClientRect().top >=
          items[0].getBoundingClientRect().bottom,
    );

  await page.locator(".menu-toggle").click();
  checks.mobileMenuAfterScroll = await page.locator(".panel-menu").isVisible();
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForFunction(
    () =>
      document
        .querySelector(".hero")
        .style.getPropertyValue("--scroll-shift") === "0px",
  );
  checks.reducedMotion = await page
    .locator(".scene-image")
    .evaluate((i) => getComputedStyle(i).animationName === "none");
  checks.imagesLoaded = await page
    .locator("main img")
    .evaluateAll((items) =>
      items.every((i) => i.complete && i.naturalWidth > 0),
    );
  const passed = Object.values(checks).every(Boolean) && !errors.length;

  console.log(JSON.stringify({ passed, checks, errors }, null, 2));
  await browser.close();
  if (!passed) process.exitCode = 1;
})();
