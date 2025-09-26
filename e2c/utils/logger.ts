import fs from 'fs';
import path from 'path';
import pino from 'pino';
import pretty from 'pino-pretty';

const logLevel = process.env['LOG_LEVEL'] || 'info';

const logDir = path.resolve(process.cwd(), 'test-results');

// Create test-results folder if it doesn't exist
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const logFilePath = path.join(logDir, 'playwright.log');

const streams = [
  {
    level: logLevel,
    stream: fs.createWriteStream(logFilePath, { flags: 'a' }),
  },
  {
    level: logLevel,
    stream: pretty({
      colorize: true,
      translateTime: 'yyyy-mm-dd HH:MM:ss',
      ignore: 'pid,hostname',
    }),
  },
];

const logger = pino(
  { level: 'debug' },
  pino.multistream(streams)
);

export default logger;
