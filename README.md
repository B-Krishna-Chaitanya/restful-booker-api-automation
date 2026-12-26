# Restful-Booker API Automation Framework

A clean, modular API test automation framework built with **Playwright (ES6)** for the [Restful-Booker](https://restful-booker.herokuapp.com) playground API. Designed around maintainability, fast feedback, and practical industry standards without unnecessary over-engineering.

## Tech Stack

- **Test Runner & API Client:** Playwright Test (`@playwright/test`)
- **Language:** JavaScript (ES6 modules)
- **Schema Validation:** Ajv (JSON Schema validation)
- **Test Data Generation:** `@faker-js/faker`
- **Reporting:** Playwright HTML Reporter & Allure Report

## Project Structure

```text
├── tests/                  # API specs (health, auth, bookings CRUD, negative)
├── fixtures/               # Custom Playwright fixtures (reusable API helpers / auth / cleanup)
├── utils/                  # Shared utilities (schemaValidator.js, testData.js)
├── schemas/                # JSON Schema definitions (if externalized)
├── playwright.config.js    # Base URL, reporters, retries, and timeouts
└── package.json            # Cross-platform scripts & tag-based execution
```
