const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH,
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(process.env.PREVIEW_URL || "http://127.0.0.1:8765/", {
      waitUntil: "networkidle",
    });
    await page
      .locator(".entry-intro")
      .waitFor({ state: "detached", timeout: 6000 });
    const open = async () => {
      if ((await page.evaluate(() => scrollY)) > 200) {
        // Exercise keyboard access even when native anchor scrolling hid the header.
        await page.evaluate(() => {
          scrollTo({ top: scrollY, behavior: "instant" });
          document.activeElement?.blur();
        });
        await page.locator(".menu-toggle").focus();
        await page.waitForFunction(
          () =>
            !document
              .querySelector(".masthead")
              .classList.contains("is-concealed"),
        );
      }
      await page.locator(".menu-toggle").click();
      await page.locator(".panel-menu").waitFor();
    };
    const closed = async () => {
      await page.locator("dialog").waitFor({ state: "hidden" });
    };
    await open();
    assert(
      await page
        .locator("dialog")
        .evaluate((d) =>
          d.getAnimations().some((a) => a.playState === "running"),
        ),
    );
    await page.waitForTimeout(750);

    await page.locator(".panel-close").click();
    await page.waitForTimeout(60);
    assert.equal(
      await page.locator("dialog").getAttribute("data-closing"),
      "true",
    );
    assert.equal(
      await page.evaluate(() => document.body.style.overflow),
      "hidden",
    );
    await closed();
    assert(
      await page
        .locator(".menu-toggle")
        .evaluate((el) => document.activeElement === el),
    );
    assert.notEqual(
      await page.evaluate(() => document.body.style.overflow),
      "hidden",
    );
    await open();
    await page.keyboard.press("Escape");
    await closed();
    await page.locator("button.language-toggle").click();
    await page.locator(".language-options").waitFor();
    assert.equal(await page.locator(".language-choice").count(), 3);
    await page
      .locator(".language-choice")
      .filter({ hasText: "English" })
      .click();
    assert.equal(
      await page
        .locator(".language-choice")
        .filter({ hasText: "English" })
        .getAttribute("aria-pressed"),
      "true",
    );
    await page
      .locator(".language-choice")
      .filter({ hasText: "简体中文" })
      .click();
    assert.equal(
      await page
        .locator(".language-choice")
        .filter({ hasText: "简体中文" })
        .getAttribute("aria-pressed"),
      "true",
    );
    assert.equal(await page.locator(".page").getAttribute("lang"), "th");
    assert(
      (await page.locator(".hero-course-description").textContent()).includes(
        "หลักสูตร Networking",
      ),
    );
    assert(
      (await page.locator(".language-preview-note").textContent()).includes(
        "เนื้อหาเว็บไซต์ยังเป็นภาษาไทย",
      ),
    );
    await page.keyboard.press("Escape");
    await closed();
    assert(
      await page
        .locator("button.language-toggle")
        .evaluate((el) => el === document.activeElement),
    );
    await open();
    await page.locator(".menu-language").click();
    await page.locator(".language-options").waitFor();
    await page.getByRole("button", { name: "กลับไปเมนู", exact: true }).click();
    await page.locator(".panel-menu").waitFor();
    await page.keyboard.press("Escape");
    await closed();
    await open();
    await page.locator('.panel-menu [data-panel="approach"]').click();
    await closed();
    await page.waitForFunction(
      () =>
        Math.abs(document.querySelector("#team").getBoundingClientRect().top) <
        160,
    );
    assert.notEqual(
      await page.evaluate(() => document.body.style.overflow),
      "hidden",
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open();
    assert.equal(
      await page.locator("dialog").evaluate((d) => d.getAnimations().length),
      0,
    );
    await page.keyboard.press("Escape");
    await closed();
    const sizes = [];
    for (const width of [320, 390, 430, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => scrollTo(0, 0));
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      const metrics = await page.evaluate(() => {
        const label = document
          .querySelector(".brand span")
          .getBoundingClientRect();
        const left = document
          .querySelector(".language-toggle")
          .getBoundingClientRect();
        const right = document
          .querySelector(".menu-toggle")
          .getBoundingClientRect();
        return {
          noOverflow: document.documentElement.scrollWidth === innerWidth,
          nameFits:
            innerWidth > 760 ||
            (label.left >= left.right + 5 && label.right <= right.left - 5),
        };
      });
      assert(metrics.noOverflow && metrics.nameFits);
      sizes.push({ width, ...metrics });
    }
    assert.equal(
      await page.locator(".brand").textContent(),
      "ChinThai Exclusive",
    );
    assert(
      await page
        .locator(".brand img")
        .evaluate((image) => image.complete && image.naturalWidth > 0),
    );
    assert.match(
      await page.locator('link[rel="icon"]').getAttribute("href"),
      /assets\/monogram(?:-[\w-]+)?\.svg$/,
    );
    const nearSection = await page
      .locator("#programme")
      .evaluate(
        (section) => section.getBoundingClientRect().top + scrollY - 150,
      );
    await page.evaluate(
      (y) => scrollTo({ top: y, behavior: "instant" }),
      nearSection,
    );
    await page.waitForTimeout(500);
    assert(Math.abs((await page.evaluate(() => scrollY)) - nearSection) < 2);
    assert.equal(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollSnapType,
      ),
      "none",
    );
    await page.evaluate(() => document.activeElement?.blur());
    await page.evaluate(() => scrollTo({ top: 1600, behavior: "instant" }));
    await page.waitForFunction(() =>
      document.querySelector(".masthead").classList.contains("is-concealed"),
    );
    await page.evaluate(() => scrollBy({ top: -5, behavior: "instant" }));
    await page.waitForTimeout(80);
    assert(await page.locator(".masthead.is-concealed").count());
    await page.evaluate(() => scrollBy({ top: -60, behavior: "instant" }));
    await page.waitForFunction(
      () =>
        !document.querySelector(".masthead").classList.contains("is-concealed"),
    );
    assert.equal(
      await page
        .locator(".masthead")
        .evaluate((el) => getComputedStyle(el).transitionDuration),
      "0s",
    );
    await page.evaluate(() => scrollBy({ top: 120, behavior: "instant" }));
    await page.waitForFunction(() =>
      document.querySelector(".masthead").classList.contains("is-concealed"),
    );
    await page.locator(".language-toggle").focus();
    assert.equal(await page.locator(".masthead.is-concealed").count(), 0);
    await page.locator(".language-toggle").click();
    await page.locator(".language-options").waitFor();
    assert.equal(await page.locator(".masthead.is-concealed").count(), 0);
    await page.keyboard.press("Escape");
    await closed();
    assert.deepEqual(errors, []);
    console.log({
      passed: true,
      animatedOpenAndClose: true,
      escape: true,
      focusReturn: true,
      scrollLock: true,
      scrollingIsNative: true,
      headerHidesDownAndReturnsUp: true,
      headerIgnoresTinyReversal: true,
      headerRevealsForKeyboardAndStaysForDialog: true,
      threeLanguageOptions: true,
      languageSelectionIsMockup: true,
      languageNavFromMenu: true,
      sectionNavigation: true,
      reducedMotion: true,
      sizes,
      errors,
    });
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
