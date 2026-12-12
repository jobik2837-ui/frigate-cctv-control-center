import { expect, test } from "@playwright/test";

const panel = (page: import("@playwright/test").Page) => page.locator("frigate-cctv-panel");

test.beforeEach(async ({ page }) => {
  await page.goto("/?demo");
  await expect(panel(page).locator("cc-tile")).toHaveCount(6);
});

test("six tiles, demo clearly marked, no horizontal page scroll", async ({ page }) => {
  await expect(panel(page).getByText("DEMO: ukázková data")).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  await expect(panel(page).locator("cc-tile").filter({ hasText: "Offline" })).toHaveCount(1);
});

test("live mode hides the playback panel; OVLÁDÁNÍ toggles PTZ only in live", async ({ page }) => {
  const p = panel(page);
  await expect(p.getByRole("button", { name: "Zpět o 10 sekund" })).toHaveCount(0);
  await expect(p.getByRole("button", { name: "⇩ Export" })).toHaveCount(0);
  const ctl = p.getByRole("button", { name: "✥ OVLÁDÁNÍ" });
  await expect(p.getByRole("button", { name: "Otočit vlevo, podržte" })).toHaveCount(0);
  await ctl.click();
  await expect(p.getByRole("button", { name: "Otočit vlevo, podržte" })).toBeVisible();
  await p.getByRole("radio", { name: "▶ ZÁZNAM" }).click();
  await expect(ctl).toBeDisabled();
  await expect(p.getByRole("button", { name: "Otočit vlevo, podržte" })).toHaveCount(0);
});

test("record mode shows time navigation", async ({ page }) => {
  const p = panel(page);
  await p.getByRole("radio", { name: "▶ ZÁZNAM" }).click();
  await expect(p.getByRole("button", { name: "Zpět o 10 sekund" })).toBeEnabled();
  await expect(p.getByRole("radiogroup", { name: "Den" }).getByRole("radio")).toHaveCount(7);
  await expect(p.getByRole("slider", { name: "Den – výběr času" })).toBeVisible();
  await expect(p.getByRole("radiogroup", { name: "Den" }).getByRole("radio").last()).toContainText("dnes");
});

test("step buttons move the cursor by exactly ±10 s and ±1 s", async ({ page }) => {
  const p = panel(page);
  await p.getByRole("radio", { name: "▶ ZÁZNAM" }).click();
  await p.getByRole("button", { name: "Pauza" }).click();
  const time = p.locator(".head .time");
  const read = async () => { const [h, m, s] = (await time.innerText()).split(":").map(Number); return h * 3600 + m * 60 + s; };
  const t0 = await read();
  await p.getByRole("button", { name: "Zpět o 10 sekund" }).click();
  await expect.poll(read).toBe(t0 - 10);
  await p.getByRole("button", { name: "Vpřed o 1 sekundu" }).click();
  await expect.poll(read).toBe(t0 - 9);
});

test("switching camera keeps time and warns when it has no recording", async ({ page }) => {
  const p = panel(page);
  await p.getByRole("radio", { name: "▶ ZÁZNAM" }).click();
  await p.getByRole("button", { name: "Pauza" }).click();
  const before = await p.locator(".head .time").innerText();
  await p.getByRole("button", { name: /DEMO Dvůr/ }).click();
  await expect(p.locator(".head .time")).toHaveText(before);
  await expect(p.getByRole("status").filter({ hasText: "nemá" })).toBeVisible();
});

test("export defaults to −2/+5 min and never claims success falsely", async ({ page }) => {
  const p = panel(page);
  await p.getByRole("radio", { name: "▶ ZÁZNAM" }).click();
  // tap early in the day bar so the +5 min window is not clamped to "now"
  const bar = p.getByRole("slider", { name: "Den – výběr času" });
  const box = (await bar.boundingBox())!;
  await bar.click({ position: { x: box.width * 0.2, y: box.height / 2 } });
  await expect(p.locator(".head .time")).toHaveText(/^0[45]:/);
  await p.getByRole("button", { name: "Pauza" }).click().catch(() => {});
  await p.getByRole("button", { name: "⇩ Export" }).click();
  const dlg = p.locator("dialog#export");
  await expect(dlg).toContainText("−2 min 0 s");
  await expect(dlg).toContainText("+5 min 0 s");
  await expect(dlg.getByText("Uloženo")).toHaveCount(0);
  await dlg.getByRole("button", { name: "Exportovat do složky" }).click();
  await expect(dlg.getByRole("status").filter({ hasText: /Ve frontě|Exportuji/ })).toBeVisible();
  await expect(dlg).toContainText("Uloženo do složky exportů", { timeout: 10000 });
  const download = page.waitForEvent("download");
  await dlg.getByRole("button", { name: "⇩ Stáhnout" }).click();
  expect((await download).suggestedFilename()).toMatch(/_DEMO\.txt$/);
  await dlg.getByRole("button", { name: "Přejít na exporty" }).click();
  await expect(p.locator(".cards .card")).toHaveCount(1);
  await expect(p.locator(".card .thumb img")).toBeVisible();
  await p.getByRole("tab", { name: "Kamery" }).click();
  await expect(p.locator("cc-tile")).toHaveCount(6);
});

test("time input validates", async ({ page }) => {
  const p = panel(page);
  await p.getByRole("radio", { name: "▶ ZÁZNAM" }).click();
  await p.locator(".head .time").click();
  await p.getByLabel("Čas HH:MM:SS").fill("25:00");
  await p.getByLabel("Čas HH:MM:SS").press("Enter");
  await expect(p.getByRole("alert")).toContainText("neexistuje");
});

test("day bar tap centres the 1 h timeline on the tapped time", async ({ page }) => {
  const p = panel(page);
  await p.getByRole("radio", { name: "▶ ZÁZNAM" }).click();
  const bar = p.getByRole("slider", { name: "Den – výběr času" });
  const box = (await bar.boundingBox())!;
  await bar.click({ position: { x: box.width * 0.5, y: box.height / 2 } }); // ~12:00
  await expect(p.locator(".head .time")).toHaveText(/^1[12]:/);
});

test("event buttons jump 5 s before the nearest person/car event", async ({ page }) => {
  const p = panel(page);
  await p.getByRole("radio", { name: "▶ ZÁZNAM" }).click();
  const bar = p.getByRole("slider", { name: "Den – výběr času" });
  const box = (await bar.boundingBox())!;
  await bar.click({ position: { x: box.width * 0.4, y: box.height / 2 } });
  await p.getByRole("button", { name: "Pauza" }).click().catch(() => {});
  const read = async () => { const [h, m, s] = (await p.locator(".head .time").innerText()).split(":").map(Number); return h * 3600 + m * 60 + s; };
  const t0 = await read();
  await p.getByRole("button", { name: "Další událost (5 s před ní)" }).click();
  await expect.poll(read).toBeGreaterThan(t0);
  const t1 = await read();
  expect((t1 + 5) % 600).toBe(137); // demo events sit at :x2:17 + 10-min grid
  await p.getByRole("button", { name: "Pauza" }).click().catch(() => {});
  await p.getByRole("button", { name: "Předchozí událost (5 s před ní)" }).click();
  await expect.poll(read).toBeLessThan(t1);
});
