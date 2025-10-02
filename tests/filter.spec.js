const { test, expect } = require('@playwright/test');

test.describe('Dynamic Recipe Filtering with Real API Calls', () => {
  let request;

  test.beforeAll(async ({ playwright }) => {
    request = await playwright.request.newContext({ baseURL: 'http://localhost:3000' });
  });

  test.afterAll(async () => {
    await request.dispose();
  });

  test('Exclude cuisines dynamically', async () => {
    const allResp = await request.get('/recipes');
    expect(allResp.ok()).toBeTruthy();
    const allRecipes = await allResp.json();
    const uniqueCuisines = [...new Set(allRecipes.map(r => r.cuisine))];
    console.log('All cuisines:', uniqueCuisines);

    const excludeCuisine = uniqueCuisines[0];
    console.log(`Excluding: ${excludeCuisine}`);

    const resp = await request.get(`/recipes?exclude=${excludeCuisine}`);
    const filtered = await resp.json();
    console.log('Filtered response:', filtered);

    expect(filtered.map(r => r.cuisine)).not.toContain(excludeCuisine);
  });

  test('Include cuisines dynamically', async () => {
    const allResp = await request.get('/recipes');
    const allRecipes = await allResp.json();
    const uniqueCuisines = [...new Set(allRecipes.map(r => r.cuisine))];
    console.log('All cuisines:', uniqueCuisines);

    const includeCuisine = uniqueCuisines[1];
    console.log(`Including only: ${includeCuisine}`);

    const resp = await request.get(`/recipes?include=${includeCuisine}`);
    const filtered = await resp.json();
    console.log('Filtered response:', filtered);

    const resultCuisines = [...new Set(filtered.map(r => r.cuisine))];
    expect(resultCuisines).toEqual([includeCuisine]);
  });
});