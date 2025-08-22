# Puppeteer Testing Suite

This directory contains end-to-end tests using Puppeteer to verify the functionality of marcelo.ooo.

## Setup

The testing dependencies are already installed:
- `puppeteer` - Browser automation
- `jest` - Testing framework
- `@types/puppeteer` - TypeScript types

## Running Tests

### Prerequisites
1. Start the development server:
   ```bash
   npm run dev
   ```

2. Ensure the site is accessible at `http://localhost:3000`

### Test Commands

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run only navigation tests
npm run test:nav

# Run only recommendations tests
npm run test:recs

# Run with the custom test runner (checks if dev server is running)
node test-runner.js
```

## Test Structure

### `tests/setup.ts`
- Global test configuration
- Browser setup and teardown
- Page lifecycle management

### `tests/utils/test-helpers.ts`
- Utility functions for common test operations
- Screenshot capture
- Element waiting
- Navigation helpers

### `tests/navigation.test.ts`
- Header navigation functionality
- Theme toggle testing
- Mobile navigation
- 404 error handling
- URL routing verification

### `tests/recommendations.test.ts`
- Recommendations page loading
- Category switching
- Supabase data fetching
- Error handling
- Responsive design testing

## Test Coverage

### Navigation Tests
- ✅ Homepage loading
- ✅ Navigation between pages (Timeline, Projects, Recommendations, Ideas)
- ✅ Theme toggle functionality
- ✅ Mobile navigation
- ✅ 404 error handling

### Recommendations Tests
- ✅ Page loading without errors
- ✅ Category tab switching
- ✅ Recommendation card display
- ✅ Supabase integration
- ✅ Network failure handling
- ✅ Responsive design (mobile/tablet)

### Error Detection
- Console error monitoring
- Network request failures
- Missing elements
- Broken navigation

## Screenshots

Test screenshots are automatically saved to `tests/screenshots/` with timestamps for:
- Page loading states
- Different recommendation categories
- Mobile/tablet layouts
- Error states

## Configuration

### Environment Variables
- `TEST_URL` - Base URL for testing (default: `http://localhost:3000`)

### Jest Configuration
- Located in `jest.config.js`
- 30-second timeout for Puppeteer operations
- TypeScript support via ts-jest

## Debugging

### Verbose Mode
```bash
npm test -- --verbose
```

### Run Tests in Headed Mode
Modify `tests/setup.ts` and change `headless: true` to `headless: false` to see the browser.

### Console Logs
All console errors from the browser are captured and reported in test failures.

## Adding New Tests

1. Create new test files in the `tests/` directory
2. Import test utilities from `tests/utils/test-helpers.ts`
3. Use the global `__PAGE__` variable for Puppeteer operations
4. Follow the existing naming conventions

Example:
```typescript
import { Page } from 'puppeteer';
import { navigateToPage, waitForElement } from './utils/test-helpers';

describe('My Feature Tests', () => {
  let page: Page;

  beforeEach(async () => {
    page = global.__PAGE__;
  });

  test('should do something', async () => {
    await navigateToPage(page, '/my-page');
    await waitForElement(page, 'h1');
    // Add assertions
  });
});
```

## Known Issues

1. **Navigation Tests**: Some navigation clicks might need additional wait time for animations
2. **Supabase Tests**: Tests depend on actual Supabase connection - mock if needed for CI
3. **Mobile Tests**: Viewport changes might affect subsequent tests - ensure proper cleanup

## Future Improvements

- [ ] Add visual regression testing
- [ ] Add accessibility testing
- [ ] Add performance testing (Core Web Vitals)
- [ ] Mock Supabase for isolated testing
- [ ] Add CI/CD integration
- [ ] Add test coverage reporting