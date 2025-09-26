import path from 'path';
import fs from 'fs';
import { Page } from '@playwright/test';
import logger from './logger';

const screenshotsDir = path.join(process.cwd(), 'test-results');

if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
  logger.debug(`Created directory: ${screenshotsDir}`);
}

export async function takeScreenshot(page: Page, filename: string) {
  const filePath = path.join(screenshotsDir, `${filename}.png`);
  await page.screenshot({ path: filePath, fullPage: true });
  logger.debug(`Screenshot saved to: ${filePath}`);
}
