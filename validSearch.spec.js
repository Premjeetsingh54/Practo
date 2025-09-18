// import { test,expect } from '@playwright/test';
// import { PractoSearchPage } from '../Pages/searchPage.js';
// //import data from '../Data/searchData.json' assert { type: 'json' };
// import { getTestData } from '../Utils/excelReader.js'; 
 
 
// const testData = getTestData('tests/Data/Book1.xlsx', 'Sheet1');
// const data = testData[0];
// test('Search with valid specialty + location', async ({ page }) => {
//   const practo = new PractoSearchPage(page);

//   await practo.open();
//   await practo.setLocation(data.location);
//   await practo.setSpecialty(data.specialty);
// //   await practo.submitSearch();
//   await practo.verifyResults(data.specialty);
//   await page.waitForTimeout(1000); // waits for 3 seconds

//       // Step 6: Ensure results exist
//   const count = await practo.resultsCount();
//   expect(count).toBeGreaterThan(0);
// });
 









import { test, expect } from '@playwright/test';
import { PractoSearchPage } from '../Pages/searchPage.js';
// import data from '../Data/searchData.json' assert { type: 'json' };
import { getTestData } from '../Utils/excelReader.js';

// Load test data from Excel file
const testData = getTestData('tests/Data/Book1.xlsx', 'Sheet1');
const data = testData[0]; // Use the first row of test data

test('Search with valid specialty + location', async ({ page }) => {
  const practo = new PractoSearchPage(page);

  // Step 1: Open Practo homepage
  await practo.open();

  // Step 2: Set location and specialty from test data
  await practo.setLocation(data.location);
  await practo.setSpecialty(data.specialty);

  // Step 3: Verify that results match the expected specialty
  await practo.verifyResults(data.specialty);

  // Step 4: Wait briefly to ensure results are loaded
  await page.waitForTimeout(1000); // Waits for 1 second

  // Step 5: Ensure that results are visible
  const count = await practo.resultsCount();
  expect(count).toBeGreaterThan(0); // Assert that results are present
});
