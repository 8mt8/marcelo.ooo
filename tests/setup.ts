import { Browser, Page } from 'puppeteer';
import puppeteer from 'puppeteer';

// Global test configuration
declare global {
  var __BROWSER__: Browser;
  var __PAGE__: Page;
}

beforeAll(async () => {
  global.__BROWSER__ = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
});

afterAll(async () => {
  if (global.__BROWSER__) {
    await global.__BROWSER__.close();
  }
});

beforeEach(async () => {
  global.__PAGE__ = await global.__BROWSER__.newPage();
  // Set viewport for consistent testing
  await global.__PAGE__.setViewport({ width: 1280, height: 720 });
});

afterEach(async () => {
  if (global.__PAGE__) {
    await global.__PAGE__.close();
  }
});