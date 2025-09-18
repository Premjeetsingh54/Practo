// import { test, expect } from '@playwright/test';
// import { PractoSearchPage } from '../Pages/searchPage.js';

// import { getTestData } from '../Utils/excelReader.js'; 

// const testData = getTestData('tests/Data/Book1.xlsx', 'Sheet1');
// const data = testData[1];

// test('Apply Availability Filter', async ({ page }) => {
//   const practo = new PractoSearchPage(page);
 
//   await practo.open();
//   await practo.setLocation(data.location);
//   await practo.setSpecialty(data.specialty);
//   await practo.submitSearch();
//   await practo.applyAvailabilityFilter(data.availabilityFilter);
//   //await page.pause()
 
//   await expect(practo.resultCards.first()).toBeVisible();
// });









import { test, expect } from '@playwright/test';
import { PractoSearchPage } from '../Pages/searchPage.js';
import { getTestData } from '../Utils/excelReader.js';

// Read test data from Excel file
const testData = getTestData('tests/Data/Book1.xlsx', 'Sheet1');
const data = testData[1]; // Selecting the second row of test data

test('Apply Availability Filter', async ({ page }) => {
  // Initialize the Practo search page object
  const practo = new PractoSearchPage(page);

  // Open the Practo search page
  await practo.open();

  // Set location from test data
  await practo.setLocation(data.location);

  // Set specialty from test data
  await practo.setSpecialty(data.specialty);

  // Submit the search form
  await practo.submitSearch();

  // Apply availability filter from test data
  await practo.applyAvailabilityFilter(data.availabilityFilter);

  // Optional: Pause for debugging
  // await page.pause();

  // Assert that at least one result card is visible
  await expect(practo.resultCards.first()).toBeVisible();
});
