#!/usr/bin/env node

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { once } from "node:events";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const outputPath = process.argv[2];
if (!outputPath || process.argv.length > 3) {
  console.error("Usage: acceptance.mjs OUTPUT_DIR");
  process.exit(2);
}

const output = resolve(outputPath);
const consumer = fileURLToPath(new URL("../consumer/", import.meta.url));
const require = createRequire(join(consumer, "package.json"));
const frameworks = ["react", "vue", "angular", "svelte"];
const widths = [390, 1440];

const button = (page, name) => page.getByRole("button", { name, exact: true });
const heading = (page, name) => page.getByRole("heading", { name, exact: true });
const visibleText = (page, label) => page.getByText(label, { exact: true });
const normalize = (value) => value.trim().replace(/\s+/g, " ");
const closeTo = (actual, expected, message, tolerance = 2) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${message}: ${actual} vs ${expected}`);

async function boxes(locators) {
  return Promise.all(locators.map((locator) => locator.evaluate((element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    const round = (value) => Math.round(value * 100) / 100;
    return { x: round(x), y: round(y + scrollY), width: round(width), height: round(height) };
  })));
}

function layout(boxes, width, horizontal) {
  for (const [i, box] of boxes.entries()) {
    assert.ok(box.width > 0 && box.height > 0, "Grid item must have visible size");
    assert.ok(box.x >= -1 && box.x + box.width <= width + 1, "Grid item must fit the viewport");
    closeTo(box.width, boxes[0].width, "Equal-width grid items");
    if (i === 0) continue;
    const previous = boxes[i - 1];
    if (horizontal) {
      closeTo(box.y, previous.y, "Grid items must share a row");
      assert.ok(box.x >= previous.x + previous.width - 1, "Grid items must flow left to right");
    } else {
      closeTo(box.x, previous.x, "Grid items must share a column");
      assert.ok(box.y >= previous.y + previous.height - 1, "Grid items must flow top to bottom");
    }
  }
}

async function textLines(locator) {
  return locator.evaluate(element => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const rows = Array.from(range.getClientRects()).filter(rect => rect.width > 0);
    return new Set(rows.map(rect => Math.round(rect.top))).size;
  });
}

async function fitsPage(page, width, geometry) {
  const viewport = await page.evaluate(() => ({
    innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  geometry.documentWidth = viewport.scrollWidth;
  assert.equal(viewport.innerWidth, width);
  assert.ok(viewport.scrollWidth <= width + 1, `Horizontal document overflow: ${viewport.scrollWidth}px`);
}

async function list({ page, width, evidence, shot }) {
  const codes = ["CUST-8021", "CUST-8022", "CUST-8023"];
  const table = page.getByRole("table");
  const cells = table.locator("tbody tr td:nth-child(2)");
  const row = (code) => table.getByRole("row").filter({
    has: page.getByRole("cell", { name: code, exact: true }),
  });
  const checkbox = (code) => row(code).getByRole("checkbox");
  const selectAll = table.locator("thead").getByRole("checkbox");
  const tableCodes = async () => (await cells.allTextContents()).map(normalize);
  const search = page.getByPlaceholder("搜索客户编号或企业全称...");
  await heading(page, "企业客户管理").waitFor();
  await row(codes[2]).waitFor();
  assert.deepEqual(await tableCodes(), codes);
  const company = button(row(codes[0]), "未来智造科技有限公司");
  evidence.companyNameLines = await textLines(company);
  assert.ok(evidence.companyNameLines <= 2 && evidence.companyNameLines > 0,
    "The customer name must remain readable inside the horizontally scrolling table");
  await shot("list");

  await checkbox(codes[0]).check();
  await search.fill(codes[1]);
  await row(codes[0]).waitFor({ state: "hidden" });
  evidence.filter = await tableCodes();
  assert.deepEqual(evidence.filter, [codes[1]]);
  assert.equal(await selectAll.isChecked(), false, "A hidden selection must not mark the filtered header checked");
  assert.equal(await checkbox(codes[1]).isChecked(), false);
  await selectAll.check();
  evidence.immediateFilteredRowChecked = await checkbox(codes[1]).isChecked();
  await row(codes[1]).getByRole("checkbox", { checked: true }).waitFor();
  await button(page, "清空过滤").click();
  await row(codes[2]).waitFor();
  evidence.clear = await tableCodes();
  assert.deepEqual(evidence.clear, codes);
  assert.equal(await search.inputValue(), "");
  evidence.checkedAfterClear = [];
  for (const code of codes) {
    if (await checkbox(code).isChecked()) evidence.checkedAfterClear.push(code);
  }
  assert.deepEqual(evidence.checkedAfterClear, [codes[1]], "Select all must replace the old selection");
  await checkbox(codes[1]).uncheck();

  await button(row(codes[1]), "量子跃迁网络科技").click();
  const drawer = heading(page, "客户详情");
  await drawer.waitFor();
  const drawerCode = drawer.locator("..").getByText(codes[1], { exact: true });
  await drawerCode.waitFor();
  evidence.drawer = [
    await drawerCode.innerText(),
    await page.getByPlaceholder("如：杭州智联矩阵信息技术有限公司").inputValue(),
    await page.getByPlaceholder("业务负责人").inputValue(),
  ];
  assert.deepEqual(evidence.drawer, [codes[1], "量子跃迁网络科技", "林晓雪"]);
  await shot("drawer");
  await button(page, "取消").click();
  await drawer.waitFor({ state: "hidden" });

  await checkbox(codes[0]).check();
  await checkbox(codes[1]).check();
  assert.equal(await checkbox(codes[2]).isChecked(), false);
  const bulk = button(page, "批量删除");
  const toolbar = bulk.locator("xpath=..");
  const toolbarBounds = (await boxes([toolbar]))[0];
  assert.ok(toolbarBounds.x >= 0 && toolbarBounds.x + toolbarBounds.width <= width + 1,
    "The selected-record toolbar must fit the viewport");
  evidence.toolbar = { width: toolbarBounds.width, deleteLines: await textLines(bulk) };
  assert.equal(evidence.toolbar.deleteLines, 1, "The bulk delete action must be readable on one line");
  await shot("bulk-actions");
  const confirm = heading(page, /^确认删除选中的\s*2\s*个客户？$/);
  await bulk.click();
  await confirm.waitFor();
  await shot("bulk-confirm");
  await button(page, "取消").click();
  await confirm.waitFor({ state: "hidden" });
  evidence.cancel = await tableCodes();
  assert.deepEqual(evidence.cancel, codes);
  assert.ok(await checkbox(codes[0]).isChecked() && await checkbox(codes[1]).isChecked());
  await bulk.click();
  await confirm.waitFor();
  await button(page, "彻底删除").click();
  await confirm.waitFor({ state: "hidden" });
  evidence.remaining = await tableCodes();
  assert.deepEqual(evidence.remaining, [codes[2]]);
  await bulk.waitFor({ state: "hidden" });
  assert.equal(await checkbox(codes[2]).isChecked(), false);
  await row(codes[2]).getByRole("cell", { name: "云海大数据计算中心", exact: true }).waitFor();

  // Restore the initial table for measuring the same set of populated columns.
  await page.reload();
  await row(codes[2]).waitFor();
  const geometry = evidence.geometry = await table.evaluate((element) => {
    const scroller = element.parentElement;
    const initialScrollLeft = scroller.scrollLeft;
    scroller.scrollLeft = scroller.scrollWidth;
    const lastHeaderRight = element.tHead.rows[0].cells[7].getBoundingClientRect().right;
    const right = scroller.getBoundingClientRect().left + scroller.clientWidth;
    const result = {
      viewport: scroller.clientWidth,
      content: scroller.scrollWidth,
      travel: scroller.scrollLeft - initialScrollLeft,
      overflowX: getComputedStyle(scroller).overflowX,
      rightEdgeReachable: lastHeaderRight <= right + 1,
      documentTravel: scrollX,
    };
    scroller.scrollLeft = initialScrollLeft;
    return result;
  });
  await fitsPage(page, width, geometry);
  assert.match(geometry.overflowX, /^(auto|scroll)$/);
  assert.ok(geometry.rightEdgeReachable, "The action column must be reachable");
  assert.equal(geometry.documentTravel, 0);
  if (width === 390) {
    assert.ok(geometry.content > geometry.viewport && geometry.travel > 0, "The mobile table must scroll locally");
  } else {
    assert.ok(geometry.content <= geometry.viewport + 1 && geometry.travel === 0, "The desktop table must fit");
  }
}

async function form({ page, width, evidence, shot, dialogs }) {
  const submit = button(page, "确认并提交审核");
  const title = page.getByPlaceholder(/^如：2026年度/);
  const amount = page.getByPlaceholder("0.00");
  const billing = page.getByRole("combobox");
  const sales = page.getByRole("radio", { name: /标准产品销售/ });
  const service = page.getByRole("radio", { name: /年度技术服务/ });
  const dirty = visibleText(page, "有尚未保存的变更");
  const clean = visibleText(page, "所有字段已就绪");
  const titleError = visibleText(page, "合同名称不能为空");
  const amountError = visibleText(page, "请输入大于 0 的有效合同金额");
  await clean.waitFor();

  const radios = page.getByRole("radio");
  assert.equal(await radios.count(), 3);
  await shot("form");
  const geometry = evidence.geometry = {
    radioTiles: await boxes([0, 1, 2].map((i) => radios.nth(i).locator("xpath=ancestor::label[1]"))),
    settlement: await boxes([amount, billing]),
  };

  await submit.click();
  await titleError.waitFor();
  await amountError.waitFor();
  assert.deepEqual(dialogs, [], "An empty submit must not succeed");
  evidence.emptyErrors = [await titleError.innerText(), await amountError.innerText()];
  await shot("invalid");

  assert.ok(await sales.isChecked(), "The initial business type must be sales");
  await title.focus();
  await page.keyboard.press("Tab");
  assert.equal(await sales.evaluate((element) => element === document.activeElement), true);
  await page.keyboard.press("ArrowRight");
  assert.ok(await service.isChecked() && !await sales.isChecked(), "ArrowRight must select the next radio");
  assert.equal(await service.evaluate((element) => element === document.activeElement), true);
  await dirty.waitFor();
  evidence.businessType = normalize(await service.locator("xpath=ancestor::label[1]").innerText());

  const sampleTitle = "验收用年度服务合同";
  await title.fill(sampleTitle);
  evidence.rejectedAmounts = [];
  for (const value of ["0", "-1"]) {
    await amount.fill(value);
    await submit.click();
    await amountError.waitFor();
    await titleError.waitFor({ state: "hidden" });
    assert.deepEqual(dialogs, [], `Invalid amount accepted: ${value}`);
    assert.equal(await amount.inputValue(), value);
    await dirty.waitFor();
    evidence.rejectedAmounts.push(value);
  }

  await amount.fill("1234.56");
  const formURL = page.url();
  await button(submit.locator(".."), "取消").click();
  assert.equal(dialogs.length, 1, "The footer Cancel must ask before discarding edits");
  assert.equal(dialogs[0].type, "confirm");
  assert.match(dialogs[0].message, /放弃保存|放弃|未保存/);
  assert.equal(page.url(), formURL);
  assert.equal(await title.inputValue(), sampleTitle);
  assert.equal(await amount.inputValue(), "1234.56");
  assert.ok(await service.isChecked());
  await dirty.waitFor();
  evidence.footerCancelPreservedEdits = true;

  await submit.click();
  await clean.waitFor();
  await dirty.waitFor({ state: "hidden" });
  await amountError.waitFor({ state: "hidden" });
  assert.deepEqual(dialogs.slice(1), [{
    type: "alert",
    message: "合同协议已成功提交并进入法务初审流！",
  }]);
  evidence.submittedAmount = "1234.56";
  evidence.dirtyCleared = true;
  await shot("submitted");
  await fitsPage(page, width, geometry);
  layout(geometry.radioTiles, width, width === 1440);
  layout(geometry.settlement, width, width === 1440);
}

async function detail({ page, evidence, shot }) {
  await heading(page, "未来智造科技有限公司").waitFor();
  const names = ["基础信息与档案", "流转记录与审计日志", "关联签约合同 (3)"];
  const panels = ["企业登记信息", "流转与审批时间线", "关联签约合同"];
  const content = [
    ["张建国", "智能装备与工业互联网", "中国工商银行杭州高新支行"],
    ["客户评级上调为「战略大客户」", "开票信息及银行账号变更审批通过", "2024-05-10 14:00"],
    ["2026 年度服务续约框架协议", "智能装备采购合同", "工业互联网平台运维合同"],
  ];
  const steps = [[0, "overview"], [1, "audit"], [2, "contracts"], [0, "overview-restored"]];
  await heading(page, panels[0]).waitFor();
  evidence.tabs = [];
  for (const [index, name] of steps) {
    await visibleText(page, names[index]).click();
    const active = heading(page, panels[index]);
    await active.waitFor();
    for (const value of content[index]) await visibleText(page, value).waitFor();
    if (index === 2) {
      const contracts = await active.locator("..").getByRole("listitem").allTextContents();
      assert.deepEqual(contracts.map(normalize), content[index]);
    }
    for (const other of panels.filter((panel) => panel !== panels[index])) {
      await heading(page, other).waitFor({ state: "hidden" });
    }
    evidence.tabs.push({ tab: names[index], content: content[index] });
    if (name !== "overview-restored") await shot(name);
  }
}

async function dashboard({ page, width, evidence, shot }) {
  await heading(page, "早安，Jielv").waitFor();
  const metrics = [
    ["本月累计营收", "¥ 1,428,900"],
    ["活跃企业客户", "1,248 家"],
    ["待交付履约单", "38 笔"],
    ["平均流转耗时", "4.2 小时"],
  ];
  const values = page.getByRole("heading", { level: 3 });
  assert.deepEqual((await values.allTextContents()).map(normalize), metrics.map(([, value]) => value));
  for (const [index, [label]] of metrics.entries()) {
    await values.nth(index).locator("xpath=../..").getByText(label, { exact: true }).waitFor();
  }
  evidence.metrics = metrics;
  await shot("dashboard");

  const geometry = evidence.geometry = {
    cards: await boxes(metrics.map((_, i) => values.nth(i).locator("xpath=../.."))),
  };
  const chart = heading(page, "近 6 个月业务流转与营收趋势");
  await chart.waitFor();
  const months = ["5月", "6月", "7月", "8月", "9月", "10月"];
  const amounts = [65, 82, 54, 95, 78, 88];
  geometry.bars = await Promise.all(months.map(async (month) => {
    const label = visibleText(page, month);
    await label.waitFor();
    return label.locator("xpath=..").locator(".rounded-t-lg").evaluate((bar) => {
      const { x, width, height, bottom } = bar.getBoundingClientRect();
      const style = getComputedStyle(bar);
      const painted = style.visibility === "visible" && style.opacity !== "0" &&
        style.backgroundColor !== "rgba(0, 0, 0, 0)";
      return { x, width, height, bottom: bottom + scrollY, painted };
    });
  }));
  evidence.months = months;

  const activities = [
    ["未来智造科技有限公司", "由 王立峰 发起了 2026 年度续约商务协议，等待法务审核", "10 分钟前"],
    ["云海大数据计算中心", "完成发票开具申请，金额 ¥89,000.00，税务系统已同步回传", "32 分钟前"],
    ["量子跃迁网络科技", "新增管理员账号「张琳」，已自动完成企业微信权限绑定", "1 小时前"],
  ];
  const activityHeading = heading(page, "最新系统审计流水");
  await activityHeading.waitFor();
  const activityRows = activityHeading.locator("xpath=../following-sibling::*[1]/*");
  assert.equal(await activityRows.count(), activities.length);
  for (const [index, fields] of activities.entries()) {
    for (const value of fields) await activityRows.nth(index).getByText(value, { exact: true }).waitFor();
  }
  evidence.activities = activities;

  await fitsPage(page, width, geometry);
  layout(geometry.cards, width, width === 1440);
  const pixelsPerUnit = geometry.bars[3].height / amounts[3];
  for (const [index, bar] of geometry.bars.entries()) {
    assert.ok(bar.painted && bar.height > 0 && bar.width > 0, `Missing visible bar for ${months[index]}`);
    assert.ok(bar.x >= -1 && bar.x + bar.width <= width + 1, `Bar outside viewport for ${months[index]}`);
    closeTo(bar.bottom, geometry.bars[0].bottom, `Bar baseline for ${months[index]}`);
    closeTo(bar.height, amounts[index] * pixelsPerUnit, `Bar height for ${months[index]}`);
    if (index > 0) assert.ok(bar.x > geometry.bars[index - 1].x, "Months must flow left to right");
  }
  const barOrder = geometry.bars.map((bar, index) => [bar.height, amounts[index]])
    .sort(([left], [right]) => left - right).map(([, amount]) => amount);
  assert.deepEqual(barOrder, [54, 65, 78, 82, 88, 95]);
}

const scenarios = { list, form, detail, dashboard };

async function serveDist() {
  const dist = join(consumer, "dist");
  const assets = new Map();
  const digest = createHash("sha256");
  const entries = await readdir(dist, { recursive: true, withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile())
    .map((entry) => relative(dist, join(entry.parentPath, entry.name)).split("\\").join("/"))
    .sort();
  for (const path of files) {
    const contents = await readFile(join(dist, path));
    assets.set("/" + path, contents);
    digest.update(JSON.stringify([path, createHash("sha256").update(contents).digest("hex")]));
  }
  assert.ok(assets.has("/index.html"), "Build the consumer fixture into consumer/dist first");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
  const server = createServer((request, response) => {
    const path = request.url.split("?")[0];
    const file = path === "/" ? "/index.html" : path;
    if (!assets.has(file)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
    response.end(assets.get(file));
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return { server, base: `http://127.0.0.1:${server.address().port}/`, distSha256: digest.digest("hex") };
}

async function runCase({ browser, base, framework, scenario, width, evidence }) {
  const height = width === 390 ? 844 : 900;
  const context = await browser.newContext({ viewport: { width, height }, locale: "en-US", deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.setDefaultTimeout(3500);
  page.setDefaultNavigationTimeout(10000);
  const errors = [];
  const consoleErrors = [];
  const chunks = new Set();
  const dialogs = evidence.dialogs = [];
  evidence.viewport = { width, height };
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text().slice(0, 800));
  });
  page.on("response", (response) => {
    if (response.ok() && response.url().startsWith(base)) {
      const file = new URL(response.url()).pathname.split("/").at(-1);
      if (/\.js$/.test(file)) chunks.add(file);
    }
  });
  page.on("dialog", async (dialog) => {
    dialogs.push({ type: dialog.type(), message: dialog.message() });
    if (dialog.type() === "alert") await dialog.accept();
    else await dialog.dismiss();
  });

  async function shot(name) {
    const filename = `${framework}-${scenario}-${width}-${name}.png`;
    await page.screenshot({ path: join(output, filename), fullPage: true, animations: "disabled" });
    evidence.screenshots.push(filename);
  }

  try {
    const response = await page.goto(`${base}#${framework}/${scenario}`);
    assert.ok(response?.ok(), "The route must load successfully");
    const start = Date.now();
    await page.getByRole("heading", { level: 1 }).waitFor({ timeout: 30000 });
    evidence.firstHeadingMs = Date.now() - start;
    await scenarios[scenario]({ page, width, evidence, shot, dialogs });
    evidence.frameworkChunk = [...chunks].find((file) => file.startsWith(framework + "-"));
    assert.ok(evidence.frameworkChunk, `Missing compiled ${framework} entry chunk`);
    if (scenario !== "form") assert.deepEqual(dialogs, [], "Unexpected browser dialog");
    assert.deepEqual(errors, [], "Unhandled page errors");
    evidence.status = "passed";
  } catch (error) {
    evidence.error = error instanceof Error ? error.message : String(error);
    evidence.pageErrors = errors;
    evidence.consoleErrors = consoleErrors;
    evidence.loadedChunks = [...chunks];
    evidence.status = "failed";
    try { await shot("failure"); } catch (captureError) {
      evidence.screenshotError = captureError.message;
    }
  } finally {
    await context.close();
  }
}

function compareWithReact(cases) {
  const results = [];
  const delta = (observed, baseline) => Math.round((observed - baseline) * 100) / 100;
  for (const { page, width, framework, geometry } of cases) {
    if (framework === "react" || !geometry) continue;
    const baseline = cases.find((entry) => entry.framework === "react" &&
      entry.page === page && entry.width === width)?.geometry;
    if (!baseline) continue;
    const changes = { framework, page, width };
    if (page === "list") {
      changes.viewportPx = delta(geometry.viewport, baseline.viewport);
      changes.contentPx = delta(geometry.content, baseline.content);
      changes.scrollTravelPx = delta(geometry.travel, baseline.travel);
    } else if (page === "form") {
      changes.radioTileWidthPx = delta(geometry.radioTiles[0].width, baseline.radioTiles[0].width);
      changes.amountFieldWidthPx = delta(geometry.settlement[0].width, baseline.settlement[0].width);
    } else if (page === "dashboard") {
      changes.cardWidthPx = delta(geometry.cards[0].width, baseline.cards[0].width);
      if (geometry.bars && baseline.bars) {
        changes.barHeightPx = geometry.bars.map((bar, index) => delta(bar.height, baseline.bars[index].height));
      }
    }
    results.push(changes);
  }
  return results;
}

await mkdir(output, { recursive: true });
const report = {
  startedAt: new Date().toISOString(),
  node: process.version,
  runnerSha256: createHash("sha256").update(await readFile(fileURLToPath(import.meta.url))).digest("hex"),
  cases: [],
};

let server;
let browser;
try {
  const { chromium } = require("playwright");
  report.playwright = require("playwright/package.json").version;
  const fixture = await serveDist();
  server = fixture.server;
  report.distSha256 = fixture.distSha256;
  report.inputProvenance = normalize(await readFile(join(consumer, "input-commit.txt"), "utf8"));
  browser = await chromium.launch();
  report.chromium = browser.version();
  for (const width of widths) {
    for (const framework of frameworks) {
      for (const scenario of Object.keys(scenarios)) {
        const evidence = { framework, page: scenario, width, screenshots: [] };
        report.cases.push(evidence);
        await runCase({ browser, base: fixture.base, framework, scenario, width, evidence });
        console.log(`${framework}/${scenario} @ ${width}: ${evidence.status}`);
      }
    }
  }
} catch (error) {
  report.error = error.message;
} finally {
  await browser?.close();
  if (server) await new Promise((done) => server.close(done));
  report.reactDeltasPx = compareWithReact(report.cases);
  const passed = report.cases.filter((entry) => entry.status === "passed").length;
  const expected = frameworks.length * Object.keys(scenarios).length * widths.length;
  report.total = { passed, expected };
  await writeFile(join(output, "evidence.json"), JSON.stringify(report, null, 2) + "\n");
  if (report.error) console.error(report.error);
  console.log(`${passed}/${expected} passed · ${join(output, "evidence.json")}`);
  process.exitCode = !report.error && passed === expected ? 0 : 1;
}
