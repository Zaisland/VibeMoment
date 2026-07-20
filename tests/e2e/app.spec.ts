import { expect, test } from "@playwright/test";

test.describe("primary product flow", () => {
  test("home explains the product and links to the primary surfaces", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Two ingredients. One new moment.",
      }),
    ).toBeVisible();
    await expect(
      page.getByText("Life photo", { exact: true }).first(),
    ).toBeVisible();
    await expect(
      page.getByText("Persona", { exact: true }).first(),
    ).toBeVisible();
    await expect(page.getByText("New moment", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Open VibeMoment on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/Zaisland/VibeMoment");

    await page.getByRole("button", { name: "Browse examples" }).click();
    await expect(page).toHaveURL(/\/examples$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Moments you can make your own.",
      }),
    ).toBeVisible();

    await page.getByRole("button", { name: "VibeMoment home" }).click();
    await page.getByRole("button", { name: "Create your moment" }).click();
    await expect(page).toHaveURL(/\/create$/);
    await expect(
      page.getByRole("complementary", { name: "Moment inputs" }),
    ).toBeVisible();
  });

  test("examples are fixed and a setup can be loaded into the creator", async ({
    page,
  }) => {
    await page.goto("/examples");

    await expect(page.locator("article.example-row")).toHaveCount(3);
    await expect(
      page.getByRole("button", { name: "Use this setup" }),
    ).toHaveCount(3);
    await expect(page.getByText("Ratio", { exact: true })).toHaveCount(0);
    await expect(page.getByText("Resolution", { exact: true })).toHaveCount(0);

    await page.getByRole("button", { name: "Use this setup" }).first().click();

    await expect(page).toHaveURL(/\/create$/);
    await expect(
      page.getByRole("button", { name: "Choose Clover the fox" }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByRole("radio", { name: /Landscape 4:3/ }),
    ).toBeChecked();
  });

  test("the shared generation details dialog preserves route and focus", async ({
    page,
  }) => {
    await page.goto("/examples");

    const detailsTrigger = page
      .getByRole("button", { name: "Generation details" })
      .first();
    await detailsTrigger.focus();
    await detailsTrigger.click();

    const dialog = page.getByRole("dialog", { name: "Generation details" });
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("button", { name: /Plan moment/ }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(
      dialog.getByRole("heading", { name: "Scene plan" }),
    ).toBeVisible();
    await dialog.getByRole("button", { name: /Inputs/ }).click();
    await expect(
      dialog.getByRole("heading", { name: "Life photo + Persona" }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/examples$/);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(detailsTrigger).toBeFocused();
    await expect(page).toHaveURL(/\/examples$/);
  });

  test("creator generates a result and exposes the same details dialog", async ({
    page,
  }) => {
    await page.goto("/create");

    await expect(
      page.getByText("Preview simulation · no AI request is sent"),
    ).toBeVisible();
    await page.getByRole("button", { name: /^Generate ·/ }).click();
    await expect(
      page.getByRole("button", { name: "Developing moment…" }),
    ).toBeDisabled();

    const ledger = page.getByRole("complementary", { name: "Moment ledger" });
    await expect(ledger).toBeVisible({ timeout: 5_000 });
    await expect(
      ledger.getByText("Simulated result", { exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("img", { name: "Simulated VibeMoment result" }),
    ).toBeVisible();

    const detailsTrigger = page.getByRole("button", {
      name: "Generation details",
    });
    await detailsTrigger.click();
    await expect(
      page.getByRole("dialog", { name: "Generation details" }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/create$/);
  });

  test("the Life photo is the replacement control and uploads lead Persona", async ({
    page,
  }) => {
    await page.goto("/create");

    const lifePhotoChooser = page.waitForEvent("filechooser");
    await page.getByRole("button", { name: "Replace life photo" }).click();
    const chooser = await lifePhotoChooser;
    expect(chooser.isMultiple()).toBe(false);

    const upload = page.locator('input[type="file"]').nth(1);
    await upload.setInputFiles({
      name: "uploaded-persona.png",
      mimeType: "image/png",
      buffer: Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M/wHwAF/gL+X8OXYQAAAABJRU5ErkJggg==",
        "base64",
      ),
    });

    const firstPersona = page.locator(".persona-grid .persona-card").first();
    await expect(firstPersona).toHaveAccessibleName("Choose uploaded-persona");
    await expect(firstPersona).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByRole("button", { name: /Preview unavailable/ }),
    ).toBeDisabled();
    await expect(
      page.getByText("This preview setup is not bundled."),
    ).toBeVisible();
  });
});

test("mobile routes avoid horizontal page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of ["/", "/examples", "/create"]) {
    await page.goto(route);
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      page: document.documentElement.scrollWidth,
    }));
    expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport + 1);
  }
});
