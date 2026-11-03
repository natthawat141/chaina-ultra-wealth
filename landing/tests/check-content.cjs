const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH,
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1600, height: 1000 },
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
    await page
      .locator(".entry-intro")
      .waitFor({ state: "detached", timeout: 6000 });
    const checks = {};
    checks.thaiFirst =
      (await page.locator(".page").getAttribute("lang")) === "th";
    checks.noLorem = !(await page.locator("body").textContent()).includes(
      "Lorem",
    );
    checks.sameHero = (
      await page.locator(".scene-image").getAttribute("src")
    ).includes("hero-background");
    checks.onlyTwoArchivePhotosOnPage =
      (await page.locator(".heritage-photos img").count()) === 2;
    checks.threeDirectors =
      (await page.locator(".directors-grid article").count()) === 3;
    checks.visibleCurriculum =
      (await page.locator(".curriculum-grid article").count()) === 4;
    checks.visibleOrganisations = (
      await page.locator(".organisation-learning").textContent()
    ).includes("BOI");
    checks.visibleCourseFee = (
      await page.locator(".admissions-section").textContent()
    ).includes("300,000 THB");
    checks.plannedVisitsLabel = (
      await page.locator(".organisation-learning").textContent()
    ).includes("แผนหลักสูตร");
    checks.clearHero =
      (await page.locator("#hero-title").textContent()).trim() ===
        "ChinThai Exclusive" &&
      (await page.locator(".hero-course-description").textContent()).includes(
        "หลักสูตร Networking",
      );
    await page.locator('.hero-actions a[href="#admissions"]').click();
    await page.waitForFunction(
      () =>
        Math.abs(
          document.querySelector("#admissions").getBoundingClientRect().top,
        ) < 200,
    );
    checks.heroLinksToAdmissions = true;
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));

    await page.locator("button.discover").click();
    await page.waitForFunction(() => scrollY > 250);
    checks.heroCtaScrolls = true;
    await page.locator(".introduction .editorial-link").click();
    checks.programmeDetailsOpen = await page
      .locator("dialog")
      .evaluate((d) => d.open);
    await page.keyboard.press("Escape");
    await page.locator(".heritage-section").scrollIntoViewIfNeeded();
    await page.locator(".heritage-section>.editorial-link").click();
    await page.waitForURL("**/gallery");
    await page.locator(".gallery-page").waitFor();
    checks.archiveHasEight =
      (await page.locator("main .gallery-image").count()) === 8;
    checks.archiveCaptions = await page
      .locator("main .gallery-image figcaption")
      .evaluateAll((els) =>
        els.every((el) => /Scaler|BullMoon/.test(el.textContent)),
      );
    await page.locator('.gallery-invitation a[href="/apply"]').click();
    await page.waitForURL("**/apply");
    await page.locator("#fullName").waitFor();
    checks.applicationPageOpens = await page.locator("#fullName").isVisible();
    checks.mockupExplicit = (
      await page.locator(".application-mock-note").textContent()
    ).includes("ไม่มีการส่งหรือบันทึกข้อมูล");
    await page.goto(process.env.PREVIEW_URL || "http://127.0.0.1:8765/", {
      waitUntil: "networkidle",
    });
    await page
      .locator(".entry-intro")
      .waitFor({ state: "detached", timeout: 6000 });
    const sizes = [];
    for (const width of [320, 390, 430, 768, 1600]) {
      await page.setViewportSize({ width, height: width > 760 ? 1000 : 844 });
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForFunction(() => scrollY < 2);
      sizes.push({
        width,
        noOverflow: await page.evaluate(
          () => document.documentElement.scrollWidth === innerWidth,
        ),
      });
      if (width === 390) {
        await page.locator(".menu-toggle").click();
        await page.locator('.panel-menu [data-panel="approach"]').click();
        await page.waitForFunction(
          () => scrollY > 500 && !document.querySelector("dialog").open,
        );
        checks.mobileMenuNavigates = true;
        await page.locator(".heritage-section").scrollIntoViewIfNeeded();
        await page.locator(".heritage-section>.editorial-link").click();
        await page.keyboard.press("Escape");
      }
    }
    const passed =
      Object.values(checks).every(Boolean) &&
      sizes.every((size) => size.noOverflow) &&
      !errors.length;
    const report = { passed, checks, sizes, errors };
    console.log(JSON.stringify(report, null, 2));
    if (!passed) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
