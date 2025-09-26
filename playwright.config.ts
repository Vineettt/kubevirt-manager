import { defineConfig } from '@playwright/test';
import fs from 'fs';
import ini from 'ini';
import path from 'path';

// Load config.ini and parse the config for selected environment
const env = process.env['ENV'] || 'local';
const configPath = path.resolve(__dirname, 'config.ini');
const fileContent = fs.readFileSync(configPath, 'utf-8');
const parsedConfig = ini.parse(fileContent);

const envConfig = parsedConfig[env];
if (!envConfig) {
    throw new Error(`No config found for environment: ${env}`);
}

// Assign env config keys to process.env for global access
for (const [key, value] of Object.entries(envConfig)) {
    process.env[key] = value as string | undefined;
}

export default defineConfig({
    testDir: './e2c',          // Your tests directory
    timeout: 30 * 1000,          // 30 seconds per test
    workers: 4,
    use: {
        baseURL: process.env['BASE_URL'],
        headless: true,
        // You can add more common options here
    },
    reporter: [
        ['list'],                   // Console output
        ['junit', { outputFile: 'test-results/results.xml' }], // JUnit XML report
        ['html', { outputFolder: 'test-results/playwright-report', open: 'never' }]
    ],
});
