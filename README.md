# Dynamic API Filter Testing with Recipes

This project demonstrates a **dynamic strategy for testing API filters** using Playwright's `APIRequestContext` and a custom **JSON Server** setup.

Instead of simulating filters inside the test code, the server supports query parameters for **include** and **exclude** filters.

## Example Domain: Recipes

The mock API serves a list of recipes with different cuisines:
- Italian
- Indian
- Thai
- Mexican
- French

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the mock server (with custom filter logic):
   ```bash
   npm run mock
   ```

   This starts JSON Server at `http://localhost:3000`.

   Examples:
   - `http://localhost:3000/recipes?exclude=Mexican`
   - `http://localhost:3000/recipes?include=Italian,Thai`

3. In another terminal, run the Playwright tests:
   ```bash
   npm test
   ```

## What the Tests Do

- **Exclude Test**:  
  - Get all cuisines.  
  - Pick one cuisine.  
  - Call API with `?exclude=<cuisine>`.  
  - Assert it is not in the response.

- **Include Test**:  
  - Get all cuisines.  
  - Pick one cuisine.  
  - Call API with `?include=<cuisine>`.  
  - Assert only that cuisine is in the response.

## Why This Approach?

- **End-to-end realistic**: filters are applied by the API, not simulated in code.  
- **Dynamic**: adapts to whatever data is in `db.json`.  
- **Future-proof**: no brittle hardcoded assumptions.  

## Try It Yourself

Clone, install, run `npm run mock` in one terminal and `npm test` in another.  
Modify `db.json` to add new cuisines or recipes — the tests will still work without any changes.

---

This project is designed for **educational purposes** to show how QA engineers can test filtering dynamically with Playwright.
