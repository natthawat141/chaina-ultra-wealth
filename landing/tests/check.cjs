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
  page.on("requestfailed", (r) => errors.push(r.url()));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto(process.env.PREVIEW_URL || "http://127.0.0.1:8765/", {
    waitUntil: "networkidle",
  });
  await page.evaluate(() => document.fonts.ready);
  const checks = {
    desktopImageLoaded: await page
      .locator(".scene-image")
      .evaluate((i) => i.complete && i.naturalWidth > 0),
    desktopOverflow: await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  };

  await page.locator("button.discover").click();
  await page.waitForFunction(() => scrollY > 250);
  checks.heroCtaScrolls = true;
  await page.locator(".introduction .editorial-link").click();
  checks.dialogOpens = await page.locator("dialog").evaluate((d) => d.open);
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "hidden" });
  checks.escapeCloses = await page.locator("dialog").evaluate((d) => !d.open);
  await page.locator(".motion-toggle").click();
  checks.pauseWorks = await page
    .locator(".hero")
    .evaluate((h) => h.classList.contains("paused"));
  await page.setViewportSize({ width: 390, height: 844 });
  checks.mobileOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > innerWidth,
  );
  await page.locator(".menu-toggle").click();
  checks.mobileMenuOpens = await page.locator(".panel-menu").isVisible();
  await page.locator('.panel-menu [data-panel="experience"]').click();
  await page.waitForFunction(
    () =>
      !document.querySelector("dialog").open &&
      Math.abs(
        document.querySelector("#experience").getBoundingClientRect().top,
      ) < 160,
  );
  checks.menuNavigationWorks = true;
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  checks.reducedMotion = await page
    .locator(".scene-image")
    .evaluate((i) => getComputedStyle(i).animationName === "none");
  checks.errors = errors;
  const passed =
    checks.desktopImageLoaded &&
    !checks.desktopOverflow &&
    checks.dialogOpens &&
    checks.escapeCloses &&
    checks.pauseWorks &&
    !checks.mobileOverflow &&
    checks.mobileMenuOpens &&
    checks.menuNavigationWorks &&
    checks.reducedMotion &&
    !errors.length;

  console.log(JSON.stringify({ passed, ...checks }, null, 2));
  await browser.close();
  if (!passed) process.exitCode = 1;
})();
