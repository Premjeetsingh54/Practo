// import { test, expect } from "@playwright/test";
// import { PractoSearchPage } from "../Pages/searchPage";
// import { getTestData } from "../Utils/excelReader";

// const testData = getTestData("tests/Data/Book1.xlsx", "Sheet1");
// const data = testData[1];

// test.describe("Practo - Clear All Filters", () => {
//   test("should clear all filters (Fee + Availability) and still show results", async ({
//     page,
//   }) => {
//     const practo = new PractoSearchPage(page);
//     // await page.pause()

//     // Step 1: Go to Practo and search
//     await practo.open(); // fixed here (was gotoHome)
//     //console.log(data.location);
//     await practo.setLocation(data.location);
//     await practo.setSpecialty(data.specialty);
//     await practo.submitSearch();

//     // Step 2: Apply filters
//     await practo.applyFeeFilter(data.feeFilter);
//     // await page.pause();
//     await practo.applyAvailabilityFilter(data.availabilityFilter);

//     // Step 3: Clear filters
//     await practo.clearAllFilters();
//     //await page.pause()
//     // Step 4: Verify results still appear
//     const count = await practo.resultsCount();
//     expect(count).toBeGreaterThan(0);
//     //console.log(`✅ Results visible after clearing filters: ${count}`);
//   });
// });





import { test, expect } from "@playwright/test";
import { PractoSearchPage } from "../Pages/searchPage";
import { getTestData } from "../Utils/excelReader";

// Load test data from Excel file
const testData = getTestData("tests/Data/Book1.xlsx", "Sheet1");
const data = testData[1]; // Use the second row of test data

test.describe("Practo - Clear All Filters", () => {
  test("should clear all filters (Fee + Availability) and still show results", async ({ page }) => {
    const practo = new PractoSearchPage(page);

    // Step 1: Open Practo and perform search
    await practo.open(); // Navigate to the homepage
    await practo.setLocation(data.location); // Set location from test data
    await practo.setSpecialty(data.specialty); // Set specialty from test data
    await practo.submitSearch(); // Submit the search form

    // Step 2: Apply filters
    await practo.applyFeeFilter(data.feeFilter); // Apply fee filter
    await practo.applyAvailabilityFilter(data.availabilityFilter); // Apply availability filter

    // Step 3: Clear all filters
    await practo.clearAllFilters(); // Clear all applied filters

    // Step 4: Verify that results are still visible
    const count = await practo.resultsCount(); // Get the number of result cards
    expect(count).toBeGreaterThan(0); // Assert that results are present
  });
});

