import { test, expect } from '@playwright/test';
import logger from './utils/logger';

test.describe.parallel('parallel tests', () => {
    test('should open base URL', async ({ page }, testInfo) => {
        testInfo.annotations.push({ type: 'description', description: 'Test' });
        testInfo.annotations.push({ type: 'steps', description: `1.Go to ${process.env['BASE_URL'] + '/'}\n2.Click on more3.Return\n4.Click on vmlist` });

        await page.goto('/'); // uses baseURL from config
        await expect(page).toHaveURL(process.env['BASE_URL'] + '/');
        const nodeList = page.locator('a[href="/nodelist"]');
        await nodeList.first().click();
        await page.goBack();
        const vmlink = page.locator('a[href="/vmlist"]');
        await vmlink.first().click();
    });

    test('Failed Test', async ({ page }, testInfo) => {
        testInfo.annotations.push({ type: 'description', description: 'Test' });
        testInfo.annotations.push({ type: 'steps', description: `Test` });

        await page.goto('/'); // uses baseURL from config
        await expect(page).toHaveURL(process.env['BASE_URL'] + '/');

        const vmlink = page.locator('a[href="/vmlist"]');
        await vmlink.first().click();

        await page.locator('[title="New VM..."]').first().click();

        const input = page.locator('#newvm-name');
        await input.fill('Test it out');

        await expect(input).toHaveValue('Test it out');
    });

    test('Should open VM and click on new vm', async ({ page }, testInfo) => {
        testInfo.annotations.push({ type: 'description', description: 'Test' });
        testInfo.annotations.push({ type: 'steps', description: `Test` });

        await page.goto('/'); // uses baseURL from config

        await expect(page).toHaveURL(process.env['BASE_URL'] + '/');

        const vmlink = page.locator('a[href="/vmlist"]');
        await vmlink.first().click();

        await page.locator('[title="New VM..."]').first().click();

        page.once('dialog', async dialog => {
            logger.info(`Dialog message: ${dialog.message()}`);
            await dialog.accept();
        });

        const createButton = page.locator('button', { hasText: 'Create' });
        await createButton.first().click();

        const closeButton = page.locator('button', { hasText: 'Close' });
        await closeButton.first().click();

    });
})