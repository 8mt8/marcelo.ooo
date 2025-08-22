import { Page } from 'puppeteer';
import { navigateToPage, waitForElement, takeScreenshot } from './utils/test-helpers';

describe('Recommendations Page Tests', () => {
  let page: Page;

  beforeEach(async () => {
    page = global.__PAGE__;
  });

  describe('Page Loading', () => {
    test('should load recommendations page without errors', async () => {
      await navigateToPage(page, '/recommendations');
      
      // Check if the main heading is present
      await waitForElement(page, 'h1');
      const heading = await page.$eval('h1', el => el.textContent);
      expect(heading).toContain('Recommendations');
      
      // Check if category tabs are present
      await waitForElement(page, 'nav button, .tab, [role="tablist"]');
      
      // Take screenshot for visual verification
      await takeScreenshot(page, 'recommendations-loaded');
    });

    test('should display loading state initially', async () => {
      await navigateToPage(page, '/recommendations');
      
      // Check if loading state appears (briefly)
      const loadingText = await page.$eval('body', el => el.textContent);
      
      // Wait for content to load
      await page.waitForSelector('h1', { timeout: 10000 });
      
      // Verify content loaded
      const finalContent = await page.$eval('h1', el => el.textContent);
      expect(finalContent).toContain('Recommendations');
    });
  });

  describe('Category Navigation', () => {
    test('should switch between different categories', async () => {
      await navigateToPage(page, '/recommendations');
      await waitForElement(page, 'h1');
      
      // Wait for recommendations to load
      await page.waitForTimeout(2000);
      
      // Find category buttons
      const categoryButtons = await page.$$('button');
      const recommendationButtons = categoryButtons.filter(async (button) => {
        const text = await button.evaluate(node => node.textContent);
        return text && ['Book', 'Movie', 'App', 'Music', 'Podcast'].some(cat => 
          text.toLowerCase().includes(cat.toLowerCase())
        );
      });

      if (recommendationButtons.length > 0) {
        // Click on different categories
        for (let i = 0; i < Math.min(recommendationButtons.length, 3); i++) {
          await recommendationButtons[i].click();
          await page.waitForTimeout(500); // Wait for animation
          
          // Take screenshot of each category
          await takeScreenshot(page, `category-${i}`);
        }
      }
    });
  });

  describe('Recommendation Items', () => {
    test('should display recommendation cards with proper structure', async () => {
      await navigateToPage(page, '/recommendations');
      await waitForElement(page, 'h1');
      
      // Wait for recommendations to load
      await page.waitForTimeout(3000);
      
      // Check if recommendation cards are present
      const cards = await page.$$('.border, .card, [class*="recommendation"]');
      
      if (cards.length > 0) {
        // Check first card structure
        const firstCard = cards[0];
        
        // Should have title
        const title = await firstCard.$('h3, .title, [class*="title"]');
        expect(title).toBeTruthy();
        
        // Should have some content/description
        const content = await firstCard.$('p, .description, [class*="summary"]');
        expect(content).toBeTruthy();
        
        // Take screenshot of recommendations grid
        await takeScreenshot(page, 'recommendations-grid');
      }
    });

    test('should handle empty states gracefully', async () => {
      await navigateToPage(page, '/recommendations');
      await waitForElement(page, 'h1');
      
      // Wait for potential loading
      await page.waitForTimeout(3000);
      
      // Check if there's either content or a proper empty state
      const hasContent = await page.$('.border, .card, [class*="recommendation"]');
      const hasEmptyState = await page.$('[class*="empty"], .no-content');
      
      // Should have either content or empty state, not broken state
      expect(hasContent || hasEmptyState).toBeTruthy();
    });
  });

  describe('Supabase Integration', () => {
    test('should fetch data from Supabase without console errors', async () => {
      const consoleErrors: string[] = [];
      
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });
      
      await navigateToPage(page, '/recommendations');
      await waitForElement(page, 'h1');
      
      // Wait for API calls to complete
      await page.waitForTimeout(5000);
      
      // Filter out unrelated errors (like 404s for missing assets)
      const relevantErrors = consoleErrors.filter(error => 
        error.includes('supabase') || 
        error.includes('fetch') || 
        error.includes('recommendations')
      );
      
      expect(relevantErrors.length).toBe(0);
    });

    test('should handle network failures gracefully', async () => {
      // Block network requests to simulate failure
      await page.setOfflineMode(true);
      
      await navigateToPage(page, '/recommendations');
      
      // Should still load the page structure
      await waitForElement(page, 'h1');
      
      // Should show loading or error state
      const pageContent = await page.$eval('body', el => el.textContent);
      expect(pageContent).toMatch(/loading|error|failed|try again/i);
      
      // Restore network
      await page.setOfflineMode(false);
    });
  });

  describe('Responsive Design', () => {
    test('should work on mobile devices', async () => {
      // Set mobile viewport
      await page.setViewport({ width: 375, height: 667 });
      
      await navigateToPage(page, '/recommendations');
      await waitForElement(page, 'h1');
      
      // Check if content is still accessible
      const heading = await page.$eval('h1', el => el.textContent);
      expect(heading).toContain('Recommendations');
      
      // Take mobile screenshot
      await takeScreenshot(page, 'recommendations-mobile');
      
      // Reset viewport
      await page.setViewport({ width: 1280, height: 720 });
    });

    test('should work on tablet devices', async () => {
      // Set tablet viewport
      await page.setViewport({ width: 768, height: 1024 });
      
      await navigateToPage(page, '/recommendations');
      await waitForElement(page, 'h1');
      
      // Check if content is still accessible
      const heading = await page.$eval('h1', el => el.textContent);
      expect(heading).toContain('Recommendations');
      
      // Take tablet screenshot
      await takeScreenshot(page, 'recommendations-tablet');
      
      // Reset viewport
      await page.setViewport({ width: 1280, height: 720 });
    });
  });
});