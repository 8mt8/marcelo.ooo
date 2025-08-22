import { Page } from 'puppeteer';

export const BASE_URL = process.env.TEST_URL || 'http://localhost:3000';

/**
 * Wait for the page to load completely
 */
export async function waitForPageLoad(page: Page): Promise<void> {
  // Puppeteer doesn't have waitForLoadState, use waitForNavigation instead
  await page.waitForNavigation({ waitUntil: 'networkidle0' });
}

/**
 * Take a screenshot with timestamp
 */
export async function takeScreenshot(page: Page, name: string): Promise<void> {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  await page.screenshot({
    path: `tests/screenshots/${name}-${timestamp}.png`,
    fullPage: true,
  });
}

/**
 * Wait for element to be visible
 */
export async function waitForElement(page: Page, selector: string, timeout = 5000): Promise<void> {
  await page.waitForSelector(selector, { visible: true, timeout });
}

/**
 * Check for console errors
 */
export async function getConsoleErrors(page: Page): Promise<string[]> {
  const errors: string[] = [];
  
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  
  return errors;
}

/**
 * Navigate to a page and wait for it to load
 */
export async function navigateToPage(page: Page, path: string): Promise<void> {
  const url = `${BASE_URL}${path}`;
  await page.goto(url, { waitUntil: 'networkidle0' });
}

/**
 * Click an element and wait for navigation
 */
export async function clickAndWaitForNavigation(page: Page, selector: string): Promise<void> {
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle0' }),
    page.click(selector),
  ]);
}