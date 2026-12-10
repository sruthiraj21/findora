# FINDORA – Automated Testing

## Overview

FINDORA uses Node.js built-in testing tools to verify the functionality of its item validation logic.

The automated tests check whether item reports contain valid information before they are processed.

## Technologies Used

- Node.js
- Node.js Test Runner (`node:test`)
- Node.js Assertion Library (`node:assert/strict`)
- JavaScript ES Modules

## Project Structure

```text
prompt_wars/
│
├── backend/
│   └── validators/
│       └── itemValidator.js
│
└── tests/
    ├── itemValidator.test.js
    └── README.md
```

## Running the Tests

Open the terminal in the project root directory and run:

```bash
node --test tests/itemValidator.test.js
```

## Test Coverage

The test suite contains 15 test cases covering:

1. Valid Lost item submission.
2. Valid Found item submission.
3. Rejection of null request data.
4. Rejection of array request data.
5. Rejection of empty item names.
6. Rejection of invalid categories.
7. Rejection of missing locations.
8. Rejection of invalid item statuses.
9. Rejection of item names exceeding 100 characters.
10. Rejection of descriptions exceeding 1000 characters.
11. Rejection of colors exceeding 50 characters.
12. Rejection of invalid dates.
13. Acceptance of empty optional fields.
14. Acceptance of missing optional fields.
15. Rejection of whitespace-only item names.

## Test Results

All 15 automated tests passed successfully in the latest local test run.

- Total tests: 15
- Passed: 15
- Failed: 0

## Purpose

These tests help ensure that invalid item information is rejected and valid item reports pass the validation checks. They also improve the reliability and maintainability of FINDORA.