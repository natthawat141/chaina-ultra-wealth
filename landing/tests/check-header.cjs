const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH,
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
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
    const sizes = [];
    for (const width of [320, 390, 430, 768, 1600]) {
      await page.setViewportSize({ width, height: width > 760 ? 900 : 844 });
      await page.goto("http://127.0.0.1:8765/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const metrics = await page.evaluate(() => {
        const header = document
            .querySelector(".masthead")
            .getBoundingClientRect(),
          brand = document.querySelector(".brand").getBoundingClientRect(),
          label = document.querySelector(".brand span").getBoundingClientRect(),
          language = document
            .querySelector(".language-toggle")
            .getBoundingClientRect(),
          menu = document.querySelector(".menu-toggle").getBoundingClientRect();
        const mobile = innerWidth <= 760;
        return {
          noOverflow: document.documentElement.scrollWidth === innerWidth,
          centered:
            Math.abs(
              brand.left + brand.width / 2 - (header.left + header.width / 2),
            ) < 1,
          balanced:
            !mobile ||
            (Math.abs(language.width - menu.width) < 1 &&
              Math.abs(language.height - menu.height) < 1 &&
              Math.abs(language.top - menu.top) < 1),
          readableSpacing:
            !mobile ||
            (label.left >= language.right + 5 && label.right <= menu.left - 5),
          minimumTargets: !mobile || (language.width >= 44 && menu.width >= 44),
          desktopMenuHidden:
            mobile ||
            getComputedStyle(document.querySelector(".menu-toggle")).display ===
              "none",
        };
      });
      sizes.push({ width, ...metrics });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("http://127.0.0.1:8765/", { waitUntil: "networkidle" });
    await page.locator(".menu-toggle").click();
    const menu = await page.locator("dialog").evaluate((d) => ({
      fullScreen:
        Math.abs(d.getBoundingClientRect().width - innerWidth) < 1 &&
        Math.abs(d.getBoundingClientRect().height - innerHeight) < 1,
      scrollLocked: document.body.style.overflow === "hidden",
    }));
    await page.keyboard.press("Escape");
    await page.locator("dialog").waitFor({ state: "hidden" });
    const focusRestored = await page
      .locator(".menu-toggle")
      .evaluate((b) => document.activeElement === b);
    await page.locator(".masthead .language-toggle").click();
    const thaiSelected =
      (await page
        .locator('.language-options button[lang="th"]')
        .getAttribute("aria-pressed")) === "true";
    const pendingTranslations =
      (await page
        .locator('.language-options button[lang="zh-Hans"]')
        .isDisabled()) &&
      (await page.locator('.language-options button[lang="en"]').isDisabled());
    await page.keyboard.press("Escape");
    await page.locator("dialog").waitFor({ state: "hidden" });
    await page.evaluate(() => scrollTo(0, 400));
    await page.waitForFunction(() =>
      document.querySelector(".masthead").classList.contains("is-scrolled"),
    );
    const scrolledLanguageVisible = await page
      .locator(".language-toggle")
      .isVisible();
    const passed =
      sizes.every((s) =>
        Object.entries(s)
          .filter(([k]) => k !== "width")
          .every(([, v]) => v),
      ) &&
      menu.fullScreen &&
      menu.scrollLocked &&
      focusRestored &&
      thaiSelected &&
      pendingTranslations &&
      scrolledLanguageVisible &&
      !errors.length;
    const report = {
      passed,
      sizes,
      menu,
      focusRestored,
      thaiSelected,
      pendingTranslations,
      scrolledLanguageVisible,
      errors,
    };
    console.log(JSON.stringify(report, null, 2));
    if (!passed) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
