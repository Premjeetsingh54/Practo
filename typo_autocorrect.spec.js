// // tests/Testcase/typo_autocorrect.spec.js
// import { test, expect } from '@playwright/test';
// import { PractoSearchPage } from '../Pages/searchPage.js';

// import { getTestData } from '../Utils/excelReader.js'; 


// const testData = getTestData('tests/Data/Book1.xlsx', 'Sheet1');
// const data = testData[0];

// test.describe('Practo - Typo Autocorrect Test', () => {
//   test('should suggest/correct top suggestion when user types a typo', async ({ page }) => {
//     const practo = new PractoSearchPage(page);
 
//     // Step 1: Open Practo
//     await practo.open();
 
//     // Step 2: Set location
//     await practo.setLocation(data.location);
 
//     // Step 3: Enter specialty with typo (method will pick first suggestion)
//     await practo.setSpecialty(data.typoSpecialty);
 
//     // Step 4: Submit search
//     await practo.submitSearch();
 
//     // Step 5: Verify corrected results
//     await practo.verifyResults(data.location, data.expectedSpecialty);
 
//     // Step 6: Ensure results exist
//     const count = await practo.resultsCount();
//     expect(count).toBeGreaterThan(0);
//   });
// });






// tests/Testcase/typo_autocorrect.spec.js

import { test, expect } from '@playwright/test';
import { PractoSearchPage } from '../Pages/searchPage.js';
import { getTestData } from '../Utils/excelReader.js';

// Load test data from Excel file
const testData = getTestData('tests/Data/Book1.xlsx', 'Sheet1');
const data = testData[0]; // Use the first row of test data

test.describe('Practo - Typo Autocorrect Test', () => {
  test('should suggest/correct top suggestion when user types a typo', async ({ page }) => {
    const practo = new PractoSearchPage(page);

    // Step 1: Open Practo homepage
    await practo.open();

    // Step 2: Set location from test data
    await practo.setLocation(data.location);

    // Step 3: Enter specialty with typo (method will auto-select top suggestion)
    await practo.setSpecialty(data.typoSpecialty);

    // Step 4: Submit the search form
    await practo.submitSearch();

    // Step 5: Verify that results match the expected corrected specialty
    await practo.verifyResults(data.location, data.expectedSpecialty);

    // Step 6: Ensure that results are visible
    const count = await practo.resultsCount();
    expect(count).toBeGreaterThan(0); // Assert that results are present
  });
});
