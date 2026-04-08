# AI Playwright Project

This is a Playwright project for automated browser testing.

## Setup

1. Install dependencies: `npm install`
2. Install browsers: `npx playwright install`

## Running Tests

Run all tests: `npm test`

Run specific test: `npx playwright test tests/example.spec.js`

## Generating Tests

Use codegen to generate tests: `npx playwright codegen https://example.com`

## Reports

After running tests, view the HTML report: `npx playwright show-report`

## Troubleshooting

- If browsers are not installed, run `npx playwright install`
- For system dependencies, run `npx playwright install-deps`