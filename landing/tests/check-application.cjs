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
      viewport: { width: 1440, height: 960 },
      reducedMotion: "reduce",
    });
    const errors = [];
    const writes = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => {
      if (!["GET", "HEAD"].includes(request.method()))
        writes.push(request.url());
    });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.locator("header .enquire").click();
    await page.waitForURL("**/apply");
    await page.locator("#fullName").waitFor();
    assert(await page.locator("#fullName").isVisible());
    await page.getByRole("button", { name: "ตรวจสอบข้อมูล" }).click();
    assert.equal(await page.locator('[aria-invalid="true"]').count(), 6);
    assert(await page.getByRole("alert").isVisible());
    assert(
      await page
        .locator("#fullName")
        .evaluate((input) => document.activeElement === input),
    );
    const draft = {
      fullName: "ผู้สมัคร ทดสอบ",
      company: "Example Business",
      position: "กรรมการผู้จัดการ",
      country: "ประเทศไทย",
      email: "applicant@example.com",
      phone: "+66800000000",
      wechat: "demo-wechat",
      introduction:
        "ธุรกิจตัวอย่างสำหรับทดลองแบบฟอร์ม สนใจเรียนรู้ตลาดและเครือข่ายธุรกิจไทย",
    };
    for (const [field, value] of Object.entries(draft))
      await page.locator(`#${field}`).fill(value);
    await page.locator("#email").fill("incorrect-email");
    await page.getByRole("button", { name: "ตรวจสอบข้อมูล" }).click();
    assert.equal(
      await page.locator("#email").getAttribute("aria-invalid"),
      "true",
    );
    await page.locator("#email").fill(draft.email);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("DOM.enable");
    await cdp.send("CSS.enable");
    const { root } = await cdp.send("DOM.getDocument");
    const { nodeId } = await cdp.send("DOM.querySelector", {
      nodeId: root.nodeId,
      selector: "#email",
    });
    await cdp.send("CSS.forcePseudoState", {
      nodeId,
      forcedPseudoClasses: ["autofill"],
    });
    const autofill = await page.locator("#email").evaluate((input) => {
      const style = getComputedStyle(input);
      return { shadow: style.boxShadow, ink: style.webkitTextFillColor };
    });
    assert(autofill.shadow.includes("rgb(251, 248, 241)"));
    assert.equal(autofill.ink, "rgb(75, 24, 40)");
    await cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: [] });
    await cdp.detach();
    await page.getByRole("button", { name: "ตรวจสอบข้อมูล" }).click();
    await page.getByRole("heading", { name: "ตรวจสอบข้อมูลของคุณ" }).waitFor();
    assert((await page.locator("main").textContent()).includes(draft.email));
    await page.getByRole("button", { name: "กลับไปแก้ไข" }).click();
    await page.locator("#fullName").waitFor();
    for (const [field, value] of Object.entries(draft))
      assert.equal(await page.locator(`#${field}`).inputValue(), value);
    await page.locator("#company").fill("Updated Example Business");
    await page.getByRole("button", { name: "ตรวจสอบข้อมูล" }).click();
    assert(
      (await page.locator("main").textContent()).includes(
        "Updated Example Business",
      ),
    );
    await page.getByRole("button", { name: "จำลองการส่งใบสมัคร" }).click();
    assert(await page.locator("#consent-error").isVisible());
    await page.locator("#application-consent").check();
    await page.getByRole("button", { name: "จำลองการส่งใบสมัคร" }).click();
    await page.waitForURL("**/apply/preview");
    await page
      .getByRole("heading", { name: "ได้รับใบสมัครของคุณแล้ว", exact: true })
      .waitFor();
    assert(
      (await page.locator("main").textContent()).includes(
        "ยังไม่มีการส่งใบสมัคร",
      ),
    );
    assert((await page.locator("main").textContent()).includes("CT-DEMO-0001"));
    assert(!(await page.locator("main").textContent()).includes(draft.email));
    await page.reload({ waitUntil: "networkidle" });
    assert(
      await page
        .getByRole("heading", { name: "ได้รับใบสมัครของคุณแล้ว", exact: true })
        .isVisible(),
    );
    assert.equal(
      await page.locator(".application-receipt-steps li").count(),
      3,
    );
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth === innerWidth,
        ),
      );
    }
    await page.goto(base, { waitUntil: "networkidle" });
    await page.goto(new URL("/apply/preview", base).href, {
      waitUntil: "networkidle",
    });
    assert(
      await page
        .getByRole("heading", { name: "ทดลองขั้นตอนการสมัคร" })
        .isVisible(),
    );
    assert.equal(await page.locator(".application-receipt-seal").count(), 0);
    const sizes = [];
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(new URL("/apply", base).href, {
        waitUntil: "networkidle",
      });
      const noOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      );
      assert(noOverflow);
      sizes.push({ width, noOverflow });
    }
    const storageEmpty = await page.evaluate(
      () => !localStorage.length && !sessionStorage.length,
    );
    assert(storageEmpty);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.locator(".menu-toggle").click();
    await page.locator('.panel-menu [data-panel="enquire"]').click();
    await page.waitForURL("**/apply");
    await page.locator("#fullName").waitFor();
    assert.notEqual(
      await page.evaluate(() => document.body.style.overflow),
      "hidden",
    );
    await page.goto(new URL("/does-not-exist", base).href, {
      waitUntil: "networkidle",
    });
    assert(
      await page
        .getByRole("heading", { name: "ไม่พบหน้าที่ต้องการ" })
        .isVisible(),
    );
    assert.deepEqual(writes, []);
    assert.deepEqual(errors, []);
    console.log({
      passed: true,
      validation: true,
      editPreservesValues: true,
      consent: true,
      previewExplicit: true,
      directRoutes: true,
      mobileMenuApplies: true,
      noApiCalls: true,
      noBrowserStorage: storageEmpty,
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
