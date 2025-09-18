// import { test, expect } from '@playwright/test';
// import { PractoSearchPage } from '../Pages/searchPage.js';
// //import data from '../Data/searchData.json' assert { type: 'json' };
// import { getTestData } from '../Utils/excelReader.js'; 


//  const testData = getTestData('tests/Data/Book1.xlsx', 'Sheet1');
//  const data = testData[0];
// test('negative testcase', async ({ page }) => {
//     const practo = new PractoSearchPage(page);
 
//     await practo.open();
//     await practo.setLocation(data.location);
//     await practo.setSpecialty(data.wrongSpecialityInput);
//     const errorMessage = page.locator(practo.errMessage);
//     await expect(errorMessage).toHaveText(practo.couldNotDoctor);
// })






import { test, expect } from '@playwright/test';
import { PractoSearchPage } from '../Pages/searchPage.js';
// import data from '../Data/searchData.json' assert { type: 'json' };
import { getTestData } from '../Utils/excelReader.js';

// Load test data from Excel file
const testData = getTestData('tests/Data/Book1.xlsx', 'Sheet1');
const data = testData[0]; // Use the first row of test data

test('negative testcase', async ({ page }) => {
  const practo = new PractoSearchPage(page);

  // Step 1: Open Practo homepage
  await practo.open();

  // Step 2: Set location and enter incorrect specialty input
  await practo.setLocation(data.location); // Set location from test data
  await practo.setSpecialty(data.wrongSpecialityInput); // Enter invalid specialty

  // Step 3: Locate and validate error message
  const errorMessage = page.locator(practo.errMessage); // Locate error message element
  await expect(errorMessage).toHaveText(practo.couldNotDoctor); // Assert expected error text
});
