# Testing Guidelines

## Overview

This document outlines the testing strategy, tools, and best practices for the project. We use **Playwright** for web application testing and **Maestro** for mobile app testing.

---

## Testing Philosophy

### Principles

1. **Test Early, Test Often**: Write tests alongside code, not after
2. **Test at Multiple Levels**: Unit, integration, and E2E tests
3. **Test User Flows**: Focus on what users actually do
4. **Maintainable Tests**: Keep tests simple, readable, and maintainable
5. **Fast Feedback**: Tests should run quickly and provide clear feedback

### Testing Pyramid

```
        /\
       /  \      E2E Tests (Few)
      /____\     - Playwright (Web)
     /      \    - Maestro (Mobile)
    /________\   Integration Tests (Some)
   /          \  - Component integration
  /____________\ Unit Tests (Many)
                 - Component tests
                 - Utility function tests
```

---

## Web Testing with Playwright

### Overview

Playwright is a modern, fast, and reliable end-to-end testing framework for web applications. It supports multiple browsers (Chromium, Firefox, WebKit) and provides excellent debugging capabilities.

### Setup

#### Installation

```bash
npm install -D @playwright/test
npx playwright install
```

#### Configuration

Create `playwright.config.ts`:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],
  webServer: {
    command: 'npm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

### Test Structure

#### Directory Structure

```
tests/
  e2e/
    auth/
      login.spec.ts
      register.spec.ts
    products/
      product-listing.spec.ts
      product-detail.spec.ts
      add-to-cart.spec.ts
    cart/
      cart-operations.spec.ts
      checkout.spec.ts
    common/
      navigation.spec.ts
      search.spec.ts
  fixtures/
    test-data.ts
    page-objects/
      HomePage.ts
      ProductPage.ts
      CartPage.ts
```

#### Test File Template

```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
    await page.goto('/');
  });

  test('should do something', async ({ page }) => {
    // Arrange
    // Act
    // Assert
    await expect(page.locator('selector')).toBeVisible();
  });

  test('should handle edge case', async ({ page }) => {
    // Test edge cases
  });
});
```

### Best Practices

#### 1. Use Page Object Model

**Create Page Objects:**

```typescript
// tests/fixtures/page-objects/HomePage.ts
import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly cartIcon: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('[data-testid="search-input"]');
    this.cartIcon = page.locator('[data-testid="cart-icon"]');
    this.productCards = page.locator('[data-testid="product-card"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }

  async addToCart(productIndex: number) {
    await this.productCards.nth(productIndex).locator('button').click();
  }
}
```

**Use in Tests:**

```typescript
import { test, expect } from '@playwright/test';
import { HomePage } from '../fixtures/page-objects/HomePage';

test('should add product to cart', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.addToCart(0);
  await expect(homePage.cartIcon).toContainText('1');
});
```

#### 2. Use Data Test IDs

**In Components:**
```tsx
<button data-testid="add-to-cart-button">Add to Cart</button>
```

**In Tests:**
```typescript
await page.locator('[data-testid="add-to-cart-button"]').click();
```

#### 3. Organize Tests by Feature

Group related tests together:
- Authentication tests
- Product tests
- Cart tests
- Checkout tests

#### 4. Use Fixtures for Test Data

```typescript
// tests/fixtures/test-data.ts
export const testProducts = {
  validProduct: {
    id: '1',
    name: 'Test Product',
    price: 99.99,
  },
  // ... more test data
};
```

#### 5. Handle Async Operations

```typescript
// Wait for network requests
await page.waitForResponse(response => 
  response.url().includes('/api/products') && response.status() === 200
);

// Wait for elements
await page.waitForSelector('[data-testid="product-list"]');
```

### Common Test Scenarios

#### Navigation Tests

```typescript
test('should navigate to product page', async ({ page }) => {
  await page.goto('/');
  await page.click('[data-testid="product-link"]');
  await expect(page).toHaveURL('/products/1');
});
```

#### Form Tests

```typescript
test('should submit login form', async ({ page }) => {
  await page.goto('/login');
  await page.fill('[data-testid="email-input"]', 'test@example.com');
  await page.fill('[data-testid="password-input"]', 'password123');
  await page.click('[data-testid="submit-button"]');
  await expect(page).toHaveURL('/dashboard');
});
```

#### API Mocking

```typescript
test('should display products from API', async ({ page }) => {
  await page.route('**/api/products', route => {
    route.fulfill({
      status: 200,
      body: JSON.stringify([{ id: 1, name: 'Test Product' }]),
    });
  });
  
  await page.goto('/products');
  await expect(page.locator('[data-testid="product-card"]')).toHaveCount(1);
});
```

### Running Tests

```bash
# Run all tests
npx playwright test

# Run tests in specific browser
npx playwright test --project=chromium

# Run tests in UI mode (interactive)
npx playwright test --ui

# Run tests in headed mode
npx playwright test --headed

# Run specific test file
npx playwright test tests/e2e/products/product-listing.spec.ts

# Debug tests
npx playwright test --debug

# Generate test code
npx playwright codegen http://localhost:3000
```

### CI/CD Integration

```yaml
# .github/workflows/playwright.yml
name: Playwright Tests
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

---

## Mobile Testing with Maestro

### Overview

Maestro is a modern mobile UI testing framework that makes it easy to write and maintain mobile app tests. It uses a YAML-based syntax that's human-readable and easy to understand.

### Setup

#### Installation

```bash
# macOS
curl -Ls "https://get.maestro.mobile.dev" | bash

# Linux
curl -Ls "https://get.maestro.mobile.dev" | bash

# Windows (via WSL or Git Bash)
curl -Ls "https://get.maestro.mobile.dev" | bash
```

#### Verify Installation

```bash
maestro --version
```

### Test Structure

#### Directory Structure

```
tests/
  mobile/
    flows/
      auth/
        login.yaml
        register.yaml
      products/
        browse-products.yaml
        view-product-detail.yaml
        add-to-cart.yaml
      cart/
        view-cart.yaml
        checkout.yaml
    utils/
      common-actions.yaml
```

#### Basic Test File Template

```yaml
# tests/mobile/flows/auth/login.yaml
appId: com.yesdigitech.app
---
- launchApp
- tapOn: "Login"
- inputText: "test@example.com"
  id: "email-input"
- inputText: "password123"
  id: "password-input"
- tapOn: "Sign In"
- assertVisible: "Dashboard"
```

### Maestro Commands

#### Navigation Commands

```yaml
- launchApp                    # Launch the app
- stopApp                      # Stop the app
- back                         # Press back button
- scroll                       # Scroll the screen
- swipe                        # Swipe gesture
```

#### Interaction Commands

```yaml
- tapOn: "Button Text"         # Tap on element by text
- tapOn: 
    id: "button-id"            # Tap on element by ID
- longPressOn: "Element"        # Long press
- inputText: "text"            # Input text
  id: "input-id"
- scrollUntilVisible:          # Scroll until element visible
    element: "Target Element"
```

#### Assertion Commands

```yaml
- assertVisible: "Text"        # Assert element is visible
- assertNotVisible: "Text"      # Assert element is not visible
- assertTrue:                  # Assert condition is true
    script: "element.text == 'Expected'"
- assertFalse:                 # Assert condition is false
    script: "element.text != 'Unexpected'"
```

#### Advanced Commands

```yaml
- runScript:                   # Run custom script
    script: |
      if (element.text == "Expected") {
        return true
      }
- takeScreenshot: "screenshot-name"  # Take screenshot
- hideKeyboard                 # Hide keyboard
- waitForAnimationToEnd      # Wait for animations
```

### Best Practices

#### 1. Use IDs for Reliable Selection

**In Mobile App:**
```tsx
<Button testID="login-button">Login</Button>
```

**In Maestro:**
```yaml
- tapOn:
    id: "login-button"
```

#### 2. Organize Tests by User Flows

Create flows that represent complete user journeys:
- Login flow
- Product browsing flow
- Checkout flow

#### 3. Use Reusable Flows

**Create Common Actions:**

```yaml
# tests/mobile/utils/common-actions.yaml
---
- tapOn:
    id: "menu-button"
- tapOn: "Products"
```

**Use in Tests:**

```yaml
# tests/mobile/flows/products/browse-products.yaml
appId: com.yesdigitech.app
---
- launchApp
- runFlow: "../utils/common-actions.yaml"
- assertVisible: "Product List"
```

#### 4. Handle Dynamic Content

```yaml
- scrollUntilVisible:
    element:
      id: "product-card"
      index: 5
```

#### 5. Use Tags for Organization

```yaml
# tests/mobile/flows/auth/login.yaml
tags:
  - auth
  - critical
  - smoke
appId: com.yesdigitech.app
---
# ... test steps
```

### Common Test Scenarios

#### Login Flow

```yaml
# tests/mobile/flows/auth/login.yaml
appId: com.yesdigitech.app
tags:
  - auth
  - critical
---
- launchApp
- tapOn:
    id: "login-button"
- inputText: "user@example.com"
  id: "email-input"
- inputText: "password123"
  id: "password-input"
- tapOn:
    id: "submit-button"
- assertVisible: "Welcome"
```

#### Product Browsing Flow

```yaml
# tests/mobile/flows/products/browse-products.yaml
appId: com.yesdigitech.app
tags:
  - products
---
- launchApp
- tapOn: "Shop"
- assertVisible: "Product List"
- scroll
- tapOn:
    id: "product-card"
    index: 0
- assertVisible: "Product Details"
- tapOn:
    id: "add-to-cart-button"
- assertVisible: "Added to Cart"
```

#### Cart Operations Flow

```yaml
# tests/mobile/flows/cart/view-cart.yaml
appId: com.yesdigitech.app
tags:
  - cart
---
- launchApp
- tapOn:
    id: "cart-icon"
- assertVisible: "Shopping Cart"
- assertVisible:
    id: "cart-item"
- tapOn:
    id: "checkout-button"
- assertVisible: "Checkout"
```

### Running Tests

```bash
# Run all tests
maestro test tests/mobile/flows

# Run specific test
maestro test tests/mobile/flows/auth/login.yaml

# Run tests with tags
maestro test tests/mobile/flows --tag critical

# Run tests in cloud (Maestro Cloud)
maestro cloud tests/mobile/flows

# Record a test (interactive)
maestro record

# Run with specific device
maestro test tests/mobile/flows --device "iPhone 14 Pro"
```

### CI/CD Integration

```yaml
# .github/workflows/maestro.yml
name: Maestro Mobile Tests
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]
jobs:
  test:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Maestro
        run: |
          curl -Ls "https://get.maestro.mobile.dev" | bash
          echo "$HOME/.maestro/bin" >> $GITHUB_PATH
      - name: Run Maestro Tests
        run: maestro test tests/mobile/flows
      - name: Upload Test Results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: maestro-results
          path: maestro-results/
```

---

## Test Coverage Strategy

### Coverage Goals

- **Unit Tests**: 80%+ coverage for utilities and business logic
- **Component Tests**: All reusable components
- **E2E Tests**: All critical user flows
- **Integration Tests**: Key integration points

### What to Test

#### Must Test (Critical)
- User authentication flows
- Core purchase flow (add to cart → checkout)
- Payment processing
- Data persistence
- Error handling

#### Should Test (Important)
- Product browsing and search
- User profile management
- All API integrations
- Form validations
- Navigation flows

#### Nice to Test (Optional)
- UI animations
- Edge cases
- Performance scenarios
- Accessibility features

---

## Test Data Management

### Test Data Principles

1. **Isolation**: Each test should be independent
2. **Cleanup**: Clean up test data after tests
3. **Realistic**: Use realistic but fake data
4. **Maintainable**: Centralize test data

### Test Data Organization

```typescript
// tests/fixtures/test-data.ts
export const testUsers = {
  validUser: {
    email: 'test@example.com',
    password: 'Test123!@#',
    name: 'Test User',
  },
  invalidUser: {
    email: 'invalid@example.com',
    password: 'wrong',
  },
};

export const testProducts = {
  validProduct: {
    id: '1',
    name: 'Test Product',
    price: 99.99,
    category: 'Baby Gear',
  },
};
```

---

## Debugging Tests

### Playwright Debugging

```bash
# Run in debug mode
npx playwright test --debug

# Run with inspector
PWDEBUG=1 npx playwright test

# Generate trace
npx playwright show-trace trace.zip

# Take screenshot on failure (automatic)
# View HTML report
npx playwright show-report
```

### Maestro Debugging

```bash
# Run with verbose output
maestro test tests/mobile/flows --verbose

# Record test to see what's happening
maestro record

# Take screenshots
maestro test tests/mobile/flows --screenshot-on-failure

# View test results
maestro test tests/mobile/flows --output-dir results
```

---

## Continuous Integration

### Pre-commit Hooks

```json
// package.json
{
  "scripts": {
    "test:unit": "jest",
    "test:e2e": "playwright test",
    "test:mobile": "maestro test tests/mobile/flows",
    "test:all": "npm run test:unit && npm run test:e2e"
  },
  "husky": {
    "hooks": {
      "pre-commit": "npm run test:unit"
    }
  }
}
```

### CI Pipeline

```yaml
# .github/workflows/test.yml
name: Tests
on: [push, pull_request]
jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm ci
      - run: npm run test:unit
  
  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test:e2e
  
  mobile-tests:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      - run: curl -Ls "https://get.maestro.mobile.dev" | bash
      - run: npm run test:mobile
```

---

## Best Practices Summary

### General Testing Practices

1. **Write Tests First**: TDD/BDD approach when possible
2. **Keep Tests Simple**: One assertion per test when possible
3. **Use Descriptive Names**: Test names should describe what they test
4. **Avoid Test Interdependence**: Tests should run independently
5. **Clean Up**: Always clean up test data and state
6. **Mock External Services**: Don't depend on external APIs in tests
7. **Test User Behavior**: Test what users do, not implementation details

### Playwright Specific

1. **Use Page Objects**: Encapsulate page interactions
2. **Wait Explicitly**: Don't rely on implicit waits
3. **Use Data Test IDs**: More reliable than CSS selectors
4. **Group Related Tests**: Use `test.describe` blocks
5. **Use Fixtures**: Share setup code between tests

### Maestro Specific

1. **Use IDs Over Text**: More reliable element selection
2. **Organize by Flows**: Group related actions
3. **Use Reusable Flows**: DRY principle
4. **Handle Dynamic Content**: Use `scrollUntilVisible`
5. **Tag Tests**: Organize and filter tests

---

## Resources

### Playwright
- [Official Documentation](https://playwright.dev)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [API Reference](https://playwright.dev/docs/api/class-playwright)

### Maestro
- [Official Documentation](https://maestro.mobile.dev)
- [Getting Started](https://maestro.mobile.dev/getting-started)
- [Command Reference](https://maestro.mobile.dev/reference/commands)

---

## Conclusion

A comprehensive testing strategy using Playwright for web and Maestro for mobile ensures:
- **Quality**: Catch bugs before production
- **Confidence**: Deploy with confidence
- **Maintainability**: Tests serve as documentation
- **Speed**: Fast feedback loops
- **Coverage**: Test critical user flows

Remember: Good tests are maintainable, reliable, and provide value. Focus on testing what matters most to users.
