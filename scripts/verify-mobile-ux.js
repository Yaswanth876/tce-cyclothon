// Start the site first, then run npm run verify:mobile with CHROME_PATH set.
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { setTimeout: delay } = require("node:timers/promises");
const puppeteer = require("puppeteer-core");

const url = process.env.BASE_URL || "http://localhost:3000/";
const shots = path.resolve(__dirname, "../mobile-test-shots");
const viewports = [[360, 640], [390, 844], [412, 915], [768, 1024]];
const toggle = 'button[aria-controls="mobile-nav-drawer"]';
const drawer = "#mobile-nav-drawer";
const tile = '#gallery button[aria-haspopup="dialog"]';
const lightbox = '#gallery dialog[aria-labelledby="photo-title"][open]';
const activePhoto = lightbox + ' [aria-hidden="false"] img';

// Run before hydration so even a short-lived WebGL context is detected.
// Calling getContext from the test itself would create a context.
function observeWebGL() {
  window.mobileWebGL = [];
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...args) {
    if (/^(experimental-)?webgl2?$/i.test(type)) {
      window.mobileWebGL.push(type + " on canvas." + this.className);
    }
    return original.call(this, type, ...args);
  };
}

function inspectLayout() {
  const root = document.documentElement;
  const small = [];
  const targets = document.querySelectorAll('a, button, [role="button"]');
  targets.forEach((element, index) => {
    const { width, height } = element.getBoundingClientRect();
    if (width >= 44 && height >= 44) return;
    if (!element.getClientRects().length || !element.checkVisibility({ visibilityProperty: true })) return;

    const text = element.textContent.trim();
    const label = element.getAttribute("aria-label") || text ||
      element.getAttribute("href") || element.id || "(unlabelled)";
    const inline = element.matches('a[href]:not([role="button"])') &&
      getComputedStyle(element).display === "inline" && Boolean(text);
    small.push({
      inline,
      detail: `#${index + 1} <${element.localName}> ${label.replace(/\s+/g, " ")} (${width.toFixed(1)} × ${height.toFixed(1)})`,
    });
  });
  return { small, scrollWidth: root.scrollWidth, clientWidth: root.clientWidth };
}

function stickyVisible() {
  const link = document.querySelector("footer + div > a.ui-button");
  if (!link || !link.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return false;
  const box = link.getBoundingClientRect();
  const bar = link.parentElement;
  return getComputedStyle(bar).position === "fixed" &&
    Math.abs(bar.getBoundingClientRect().bottom - innerHeight) < 1 &&
    link.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
}

async function swipeNext(page) {
  // Photo neighbours are preloaded. Verify the right-hand neighbour becomes active.
  const { x, y, width, next } = await page.$eval(activePhoto, (image) => {
    const rect = image.getBoundingClientRect();
    return {
      x: rect.left + rect.width * 0.7,
      y: rect.top + rect.height / 2,
      width: rect.width,
      next: image.parentElement.nextElementSibling.querySelector("img").src,
    };
  });
  await page.touchscreen.touchStart(x, y);
  try {
    for (let i = 1; i <= 8; i++) {
      await page.touchscreen.touchMove(x - width * 0.05 * i, y);
    }
    // Let the finger come to rest so Chrome does not consume the next tap to stop a fling.
    await delay(150);
  } finally {
    await page.touchscreen.touchEnd();
  }
  await page.waitForFunction((selector, expected) => {
    const image = document.querySelector(selector);
    return image?.src === expected && image.naturalWidth > 0;
  }, {}, activePhoto, next);
}

async function verifyViewport(browser, width, height) {
  const viewport = `${width}x${height}`;
  const row = { viewport, layout: "-", targets: "-", menu: "-", CTA: "-", gallery: "-", noWebGL: "-" };
  const errors = new Set();
  const warnings = new Set();
  const consoleErrors = [];
  const networkErrors = [];
  const page = await browser.newPage();
  page.setDefaultTimeout(8000);
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));
  page.on("requestfailed", (request) => {
    networkErrors.push(`${request.failure()?.errorText} ${request.url()}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) networkErrors.push(`HTTP ${response.status()} ${response.url()}`);
  });

  async function check(name, action) {
    try {
      await action();
      row[name] = "PASS";
    } catch (error) {
      row[name] = "FAIL";
      errors.add(`${name}: ${error.message}`);
    }
  }

  async function audit() {
    const { scrollWidth, clientWidth, small } = await page.evaluate(inspectLayout);
    if (scrollWidth > clientWidth) {
      row.layout = "FAIL";
      errors.add(`Horizontal overflow: ${scrollWidth}px > ${clientWidth}px`);
    } else if (row.layout === "-") row.layout = "PASS";
    if (row.targets === "-") row.targets = "PASS";
    for (const { inline, detail } of small) {
      if (!inline) row.targets = "FAIL";
      (inline ? warnings : errors).add("Small target " + detail);
    }
  }

  async function capture(name) {
    await audit();
    await page.screenshot({ path: path.join(shots, `${viewport}-${name}.png`) });
  }

  try {
    await page.setViewport({ width, height, isMobile: true, hasTouch: true });
    await page.evaluateOnNewDocument(observeWebGL);
    await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    await page.waitForSelector("#hero", { visible: true });
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await capture("hero");
    if (await page.evaluate(stickyVisible)) errors.add("Sticky CTA visible over hero");

    await check("menu", async () => {
      await page.tap(toggle);
      await page.waitForSelector(drawer, { visible: true });
      await page.waitForSelector(toggle + '[aria-expanded="true"]');
      await page.$eval(drawer, (panel) => Promise.all(
        panel.getAnimations({ subtree: true }).map((animation) => animation.finished)
      ).then(() => true));
      await capture("menu");
      await page.keyboard.press("Escape");
      await page.waitForSelector(drawer, { hidden: true });
      await page.waitForFunction(
        (selector) => document.activeElement.matches(selector + '[aria-expanded="false"]'),
        {}, toggle
      );
    });

    await check("CTA", async () => {
      await page.$eval("#hero", (hero) => {
        window.scrollBy({ top: hero.getBoundingClientRect().bottom + 50, behavior: "instant" });
      });
      await page.waitForFunction(() => document.querySelector("#hero").getBoundingClientRect().bottom < 0);
      if (width < 768) await page.waitForFunction(stickyVisible);
      await audit();
      assert.equal(await page.evaluate(stickyVisible), width < 768, "Unexpected sticky CTA visibility");
    });

    await check("gallery", async () => {
      await page.$eval(tile, (button) => button.scrollIntoView({ block: "center", behavior: "instant" }));
      await page.waitForFunction((selector) => document.querySelector(selector + " img")?.naturalWidth > 0, {}, tile);
      await capture("gallery");
      await page.tap(tile);
      await page.waitForSelector(lightbox, { visible: true });
      await page.waitForFunction((selector) => document.querySelector(selector)?.naturalWidth > 0, {}, activePhoto);
      await capture("lightbox");
      await swipeNext(page);
      await page.tap(lightbox + ' button[aria-label="Close photo preview"]');
      await page.waitForSelector(lightbox, { hidden: true });
    });
    await page.waitForNetworkIdle({ idleTime: 300 });
    await check("noWebGL", async () => {
      const webgl = await page.evaluate(() => ({
        attempts: window.mobileWebGL,
        grid: Boolean(document.querySelector("canvas.grid-scan-canvas")),
      }));
      assert(!webgl.grid, "GridScan canvas found");
      assert.equal(webgl.attempts.length, 0, webgl.attempts.join(", "));
    });
  } catch (error) {
    errors.add(error.message);
  } finally {
    await page.close();
  }

  for (const warning of warnings) console.warn(`[${viewport}] WARN ${warning}`);
  for (const message of [...errors, ...consoleErrors, ...networkErrors]) {
    console.error(`[${viewport}] FAIL ${message}`);
  }
  const failed = errors.size + consoleErrors.length + networkErrors.length;
  return { ...row, warnings: warnings.size, console: consoleErrors.length, network: networkErrors.length,
    failures: failed, result: failed ? "FAIL" : "PASS" };
}

async function main() {
  const executablePath = process.env.CHROME_PATH?.trim();
  if (!executablePath) throw new Error("Set CHROME_PATH to your Chrome executable before running npm run verify:mobile.");
  await fs.mkdir(shots, { recursive: true });
  const browser = await puppeteer.launch({ executablePath, headless: true });
  const results = [];
  try {
    console.log(`Checking ${url} • Screenshots: ${shots}`);
    for (const [width, height] of viewports) {
      results.push(await verifyViewport(browser, width, height));
    }
    console.table(results);
    if (results.some((row) => row.result === "FAIL")) process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error("Mobile verification failed:", error.message);
  process.exitCode = 1;
});
