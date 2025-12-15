import { test, expect } from '@playwright/test';

test('test', async ({ page }) => { //this is a test created by playwright code generator
    await page.goto('https://www.google.com/?zx=1765759474103&no_sw_cr=1');
    await page.getByRole('combobox', { name: 'Buscar' }).click();
    await page.getByRole('combobox', { name: 'Buscar' }).fill('ai news');
    await page.locator('svg').nth(3).click();
    await page.locator('iframe[name="a-j0v0vj5a1frq"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
    await page.locator('iframe[name="c-j0v0vj5a1frq"]').contentFrame().locator('[id="2"]').click();
    await page.locator('iframe[name="c-j0v0vj5a1frq"]').contentFrame().locator('[id="0"]').click();
    await page.locator('iframe[name="c-j0v0vj5a1frq"]').contentFrame().locator('[id="6"]').click();
    await page.locator('iframe[name="c-j0v0vj5a1frq"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
    await page.getByRole('link', { name: 'AI News | Latest News |' }).click();
});