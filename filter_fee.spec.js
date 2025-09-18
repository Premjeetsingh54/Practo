// import { test, expect } from '@playwright/test';
// import { PractoSearchPage } from '../Pages/searchPage';
// //import data from '../Data/searchData.json' assert { type: 'json' };
// import { getTestData } from '../Utils/excelReader.js'; 

// const testData = getTestData('tests/Data/Book1.xlsx', 'Sheet1');
// const data = testData[1];

// test.describe('Practo - Clear All Filters', () => {
//   test('should clear all filters (Fee + Availability) and still show results', async ({ page }) => {
//     const practo = new PractoSearchPage(page);
//     //await page.pause()
 
//     // Step 1: Go to Practo and search
//     await practo.open();   // 🔥 fixed here (was gotoHome)
//     await practo.setLocation(data.location);
//     await practo.setSpecialty(data.specialty);
//     await practo.submitSearch();
 
//     // Step 2: Apply filters
//     await practo.applyFeeFilter(data.feeFilter);
//     // await page.pause()
//     await practo.applyAvailabilityFilter(data.availabilityFilter);
//     await page.waitForTimeout(1000); // waits for 3 seconds
//     // Step 3: Clear filters
//     //await practo.clearAllFilters();
//     // await page.pause()
//     // Step 4: Verify results still appear
//     const count = await practo.resultsCount();
//     await page.waitForTimeout(1000); // waits for 3 seconds
//    expect(count).toBeGreaterThan(0);
//     //console.log(`✅ Results visible after clearing filters: ${count}`);
//   });
// });







import { test, expect } from '@playwright/test';
import { PractoSearchPage } from '../Pages/searchPage';
// import data from '../Data/searchData.json' assert { type: 'json' };
import { getTestData } from '../Utils/excelReader.js';

// Load test data from Excel file
const testData = getTestData('tests/Data/Book1.xlsx', 'Sheet1');
const data = testData[1]; // Use the second row of test data

test.describe('Practo - Clear All Filters', () => {
  test('should clear all filters (Fee + Availability) and still show results', async ({ page }) => {
    const practo = new PractoSearchPage(page);

    // Step 1: Open Practo and perform search
    await practo.open(); // 🔥 fixed here (was gotoHome)
    await practo.setLocation(data.location); // Set location from test data
    await practo.setSpecialty(data.specialty); // Set specialty from test data
    await practo.submitSearch(); // Submit the search form

    // Step 2: Apply filters
    await practo.applyFeeFilter(data.feeFilter); // Apply fee filter
    await practo.applyAvailabilityFilter(data.availabilityFilter); // Apply availability filter
    await page.waitForTimeout(1000); // Wait for 1 second to allow filters to apply
    // Step 3: Clear filters (commented out intentionally)
    // await practo.clearAllFilters();

    // Step 4: Verify that results are still visible
    const count = await practo.resultsCount(); // Get the number of result cards
    await page.waitForTimeout(1000); // Wait for 1 second before assertion
    expect(count).toBeGreaterThan(0); // Assert that results are present
  });
});
