# End-to-end and API tests (Playwright)

Automated tests for Restful Booker APIs and UI flows (Swag Labs / Sauce Demo) using **Playwright**.

## Prerequisites

- **Node.js** (LTS recommended) — [nodejs.org](https://nodejs.org)
- **Yarn** classic (v1) or use **npm** / **pnpm** equivalents if you prefer

## Installation

From the project root:

```bash
yarn install
yarn playwright install
```

Install only Chromium (faster) if you do not need other browsers:

```bash
yarn playwright install chromium
```

## Running tests

Default execution is **headless** (no visible browser). Use **`--headed`** to see the browser, and **`--ui`** for Playwright’s **interactive Test UI**

### API vs UI (which files)

| Scope | Command |
|--------|---------|
| **API only** | `yarn test:api` |
| **UI (E2E) only** | `yarn playwright test tests/ui-tests.spec.ts` |
| **Everything** | `yarn test` |

### Headless vs headed vs Playwright UI

| Mode | Command |
|------|---------|
| **Headless** | `yarn playwright test tests/ui-tests.spec.ts` |
| **Headed** | `yarn playwright test tests/ui-tests.spec.ts --headed` |
| **Playwright Test UI** | `yarn test:ui` or `yarn playwright test --ui` |

Combine headed + Playwright UI when debugging UI flows:

```bash
yarn playwright test tests/ui-tests.spec.ts --headed --ui
```

### API tests

```bash
yarn test:api
yarn playwright test tests/api-tests.spec.ts
```

### HTML report (after a run)

```bash
yarn playwright show-report
```

## Project layout & architecture

- **`playwright.config.ts`** — shared Playwright Test settings: `testDir` is `./tests`, **Chromium** project, HTML reporter, trace on first retry. **No `baseURL`** here: app URLs live in JSON fixtures so API and UI stay independent.
- **`tests/api-tests.spec.ts`** — HTTP tests with the **`request`** fixture (`APIRequestContext`). Endpoints use **`api_test_base_url`** from **`tests/fixtures/api-test-data.json`**. The suite is **`serial`** so shared state (`token`, `bookingId`) stays ordered across steps.
- **`tests/ui-tests.spec.ts`** — browser tests using **`page`**. Base URL and credentials come from **`tests/fixtures/ui-test-data.json`**. Flows are expressed through **page objects** under **`tests/pages/`** (e.g. `LoginPage`, `InventoryPage`, `CartPage`, checkout steps), each encapsulating locators and actions for one screen. Composite methods (e.g. `loginUser`, `addProductToCart`, `assertCartContainsExpectedProducts`) keep specs readable and reuse lower-level steps.
- **Fixtures** — JSON files hold environment-specific strings (URLs, credentials, payloads) so tests stay data-driven and easy to change without touching the config.

This stack follows the usual **Playwright Test** pattern: one runner, **API tests** without a real browser window (via `request`), **UI tests** with **Page Object**-style modules, and **fixtures** as the single place for URLs and test data.


## BUG REPORT

**Title:**  
Checkout: Your Information Form is not saving field data correctly

**Description:**  
The form has three fields: First Name, Last Name, and Zip/Postal Code. When entering data in the Last Name field, the input is recorded in the First Name field instead, clearing what was previously entered and showing only the last inserted character.

**Steps to reproduce:**  
1. Open https://www.saucedemo.com/  
2. Login with (**username**: problem_user and **password**: secret_sauce)
2. Add a product to the cart  
3. Open the cart  
4. Proceed to checkout  
5. Enter data in the First Name field  
6. Enter data in the Last Name field  

**Expected result:**  
The form should register and show the user’s input in each corresponding field.

**Actual result:**  
Data typed in the Last Name field appears in the First Name field and overwrites the previously entered First Name value.

**Severity:**  
High