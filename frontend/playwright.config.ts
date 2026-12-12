import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "test/e2e",
  use: { baseURL: "http://127.0.0.1:5174", channel: "msedge", trace: "off" },
  webServer: { command: "npx vite --host 127.0.0.1 --port 5174 --strictPort --bypass-lock", url: "http://127.0.0.1:5174", reuseExistingServer: false },
  projects: [
    { name: "phone-360", use: { viewport: { width: 360, height: 780 }, hasTouch: true, isMobile: true } },
    { name: "phone-412", use: { viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true } },
    { name: "phone-landscape", use: { viewport: { width: 915, height: 412 }, hasTouch: true, isMobile: true } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 }, hasTouch: true } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
