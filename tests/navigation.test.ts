import { Page } from 'puppeteer';
import { navigateToPage, waitForElement, getConsoleErrors, takeScreenshot } from './utils/test-helpers';

describe('Navigation Tests', () => {
  let page: Page;
  let consoleErrors: string[];

  beforeEach(async () => {
    page = global.__PAGE__;
    consoleErrors = await getConsoleErrors(page);
  });

  describe('Header Navigation', () => {
    test('should load homepage successfully', async () => {
      await navigateToPage(page, '/');
      
      // Check if the header is present
      await waitForElement(page, 'header');
      
      // Check if the logo/brand is present
      const brandElement = await page.$('a[href="/"]');
      expect(brandElement).toBeTruthy();
      
      // Check page title
      const title = await page.title();
      expect(title).toContain('Marcelo.ooo');
      
      // No console errors should be present
      expect(consoleErrors).toEqual([]);
    });

    test('should navigate to Timeline page', async () => {
      await navigateToPage(page, '/');
      
      // Click on Timeline link
      await page.click('a[href="/"]');
      await page.waitForNavigation({ waitUntil: 'networkidle0' });
      
      // Verify we're on the timeline page
      const url = page.url();
      expect(url).toMatch(/\/$|\/$/);
      
      // Check if timeline content is present
      await waitForElement(page, 'main');
    });

    test('should navigate to Recommendations page', async () => {
      await navigateToPage(page, '/');
      
      // Click on Recommendations link
      await page.click('a[href="/recommendations"]');
      await page.waitForNavigation({ waitUntil: 'networkidle0' });
      
      // Verify we're on the recommendations page
      const url = page.url();
      expect(url).toContain('/recommendations');
      
      // Check if recommendations content is present
      await waitForElement(page, 'h1');
      const heading = await page.$eval('h1', el => el.textContent);
      expect(heading).toContain('Recommendations');
    });

    test('should navigate to Projects page', async () => {
      await navigateToPage(page, '/');
      
      // Click on Projects link
      await page.click('a[href="/projects"]');
      await page.waitForNavigation({ waitUntil: 'networkidle0' });
      
      // Verify we're on the projects page
      const url = page.url();
      expect(url).toContain('/projects');
    });

    test('should navigate to Ideas page', async () => {
      await navigateToPage(page, '/');
      
      // Click on Ideas link
      await page.click('a[href="/ideas"]');
      await page.waitForNavigation({ waitUntil: 'networkidle0' });
      
      // Verify we're on the ideas page
      const url = page.url();
      expect(url).toContain('/ideas');
    });
  });

  describe('Theme Toggle', () => {
    test('should toggle between light and dark theme', async () => {
      await navigateToPage(page, '/');
      
      // Find theme toggle button
      const themeToggle = await page.$('[data-testid="theme-toggle"], button[aria-label*="theme"]');
      
      if (themeToggle) {
        // Get initial theme
        const initialTheme = await page.evaluate(() => {
          return document.documentElement.classList.contains('dark');
        });
        
        // Click theme toggle
        await themeToggle.click();
        await page.waitForTimeout(500); // Wait for animation
        
        // Check if theme changed
        const newTheme = await page.evaluate(() => {
          return document.documentElement.classList.contains('dark');
        });
        
        expect(newTheme).not.toBe(initialTheme);
      }
    });
  });

  describe('Error Handling', () => {
    test('should handle 404 pages gracefully', async () => {
      await navigateToPage(page, '/non-existent-page');
      
      // Check if we get a 404 or are redirected
      const response = await page.goto(`${process.env.TEST_URL || 'http://localhost:3000'}/non-existent-page`);
      const status = response?.status();
      
      // Either 404 or redirect to home page is acceptable
      expect([200, 404]).toContain(status);
    });
  });

  describe('Mobile Navigation', () => {
    test('should show mobile menu on small screens', async () => {
      // Set mobile viewport
      await page.setViewport({ width: 375, height: 667 });
      await navigateToPage(page, '/');
      
      // Check if mobile menu button is visible
      const mobileMenuButton = await page.$('button.md\\:hidden');
      expect(mobileMenuButton).toBeTruthy();
      
      // Desktop navigation should be hidden
      const desktopNav = await page.$('nav.hidden.md\\:flex');
      if (desktopNav) {
        const isVisible = await desktopNav.isIntersectingViewport();
        expect(isVisible).toBeFalsy();
      }
    });
  });
});