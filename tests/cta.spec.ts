import { expect, test } from "@playwright/test";

// The map CTA opens noema, mounted on this origin under /writing/noema/
// (vercel.json). A local preview does not serve that path, so this checks the
// link, not its target; `pnpm check:contract` covers the mount. The disabled
// render path is covered by src/components/cta.test.ts.
test("CTA exposes route-surface contract markers and links to noema", async ({
  page,
}) => {
  await page.goto("/writing", { waitUntil: "networkidle" });

  const cta = page.locator('[data-cta="true"]');
  await expect(cta).toHaveCount(1);
  await expect(cta).toHaveAttribute("data-cta-as", "a");
  await expect(cta).toHaveAttribute("data-cta-state", "enabled");
  await expect(cta).toHaveJSProperty("tagName", "A");
  await expect(cta).toHaveAttribute("href", "/writing/noema/");
  await expect(cta).not.toHaveAttribute("target", /.*/);
  await expect(cta).not.toHaveAttribute("aria-disabled", /.*/);
  await expect(cta).not.toContainText("PRONTO");

  await cta.focus();
  await expect(cta).toBeFocused();
});
