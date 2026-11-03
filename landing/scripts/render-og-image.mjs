import { readFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = new URL("../", import.meta.url);
async function data(path, mime) {
  return `data:${mime};base64,${(await readFile(new URL(path, root))).toString("base64")}`;
}

const [logo, ornament, serif, thai] = await Promise.all([
  data("assets/monogram.svg", "image/svg+xml"),
  data("assets/ornaments/woven-ornament.svg", "image/svg+xml"),
  data("assets/fonts/cormorant-medium.ttf", "font/ttf"),
  data("assets/fonts/noto-sans-thai.ttf", "font/ttf"),
]);
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
});
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(`<!doctype html><html lang="th"><head><meta charset="utf-8"><style>
    @font-face { font-family: Cormorant; src: url('${serif}'); font-weight: 500; }
    @font-face { font-family: Thai; src: url('${thai}'); }
    * { box-sizing: border-box; }
    body { margin: 0; width: 1200px; height: 630px; background: #4b1828; color: #f3efe8; overflow: hidden; }
    main { position: relative; display: flex; height: 100%; flex-direction: column; align-items: center; justify-content: center; }
    .ornament { position: absolute; width: 660px; height: 660px; opacity: .22; }
    .top { left: -360px; top: -350px; }
    .bottom { right: -360px; bottom: -350px; transform: rotate(180deg); }
    .logo { width: 128px; height: 133px; margin-bottom: 35px; }
    h1 { font: 500 86px/1.08 Cormorant, serif; letter-spacing: .015em; margin: 0; }
    p { font: 400 28px/1.65 Thai, sans-serif; margin: 24px 0 0; text-align: center; }
    .description { color: #d9c9bd; font-size: 23px; margin-top: 3px; }
  </style></head><body><main>
    <img class="ornament top" src="${ornament}" alt="">
    <img class="ornament bottom" src="${ornament}" alt="">
    <img class="logo" src="${logo}" alt="TP">
    <h1 lang="en">ChinThai Exclusive</h1>
    <p>หลักสูตรเครือข่ายธุรกิจจีน–ไทย</p>
    <p class="description">สำหรับผู้บริหารและเจ้าของธุรกิจ</p>
  </main></body></html>`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => image.decode()));
  });
  await mkdir(new URL("public/", root), { recursive: true });
  const path = fileURLToPath(new URL("public/og-image.png", root));
  await page.screenshot({ path, type: "png" });
  console.log(`Created ${path} (1200 × 630)`);
} finally {
  await browser.close();
}
