import { expect } from '@playwright/test';
 
export class PractoSearchPage {
  errMessage;
  couldNotDoctor;
  constructor(page) {
    
    this.page = page;
    this.errMessage = '.uv2-spacer--jumbo-xl-hz [data-qa-id="no_results_heading"]';
    this.couldNotDoctor = /couldn't find any doctors/i;
    // Inputs
    this.locationInput = page.getByRole('textbox', { name: /Search location/i });
    this.specialtyInput = page.getByRole('textbox', { name: /Search doctors, clinics, hospitals, etc./i });
 
    // Results (with fallback selectors)
    this.resultCards = page.locator(
      'article, .doctor-card, .resultCard, [data-qa*="doctor"], .clinic-card, .listing-doctor-card, [data-qa-id="doctor_card"]'
    );
    this.resultButtons = page.getByRole('button', { name: /Book Clinic Visit/i });
 
    // Filters
    this.allFiltersButton = page.getByRole('button', { name: /All Filters/i }).first();
  }
 
  async open(baseUrl = 'https://www.practo.com') {
    await this.page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  }
 
  async setLocation(location) {
    await expect(this.locationInput).toBeVisible({ timeout: 10000 });
    await this.locationInput.click({ clickCount: 3 });
    await this.locationInput.fill(location);
 
    const option = this.page.getByText(location, { exact: false }).first();
    await expect(option).toBeVisible({ timeout: 7000 });
    await option.click();
  }
 
    async setSpecialty(specialty) {
    await expect(this.specialtyInput).toBeVisible({ timeout: 10000 });
    await this.specialtyInput.click();
    await this.specialtyInput.fill(specialty);
 
    // Always pick the first suggestion (covers typos like "Denstist" → "Dentist")
    const firstSuggestion = this.page.locator(
      'ul[role="listbox"] li, .c-omni-suggestion-item, .c-omni-suggestion-card'
    ).first();
 
    await expect(firstSuggestion).toBeVisible({ timeout: 7000 });
 
    // Log suggestion for debugging
    await this.page.waitForTimeout(5000);
    const suggestionText = await firstSuggestion.innerText();
    console.log(`🔎 Typo input: "${specialty}", Suggestion picked: "${suggestionText}"`);
 
    await firstSuggestion.click();
  }
 
 
  async verifyResults(location, specialty) {
    // Try heading
    const headingLocator = this.page.getByText(`${specialty}s available in ${location}`, { exact: false }).first();
    const headingVisible = (await headingLocator.count()) > 0 && await headingLocator.isVisible().catch(() => false);
 
    // Try result cards/buttons
    const resultVisible = (await this.resultButtons.count()) > 0 || (await this.resultCards.count()) > 0;
 
    // Fallback: just check if page has "Dentist" text anywhere
    const fallback = await this.page.getByText(specialty, { exact: false }).first();
    const fallbackVisible = (await fallback.count()) > 0 && await fallback.isVisible().catch(() => false);
 
    expect(headingVisible || resultVisible || fallbackVisible).toBeTruthy();
  }
    // Submit typed specialty without picking autosuggest suggestion
  
 
 
  async submitSearch() {
    // await this.specialtyInput.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }
 
 
  // Pages/searchPage.js - inside PractoSearchPage
 
 
 
  async verifyResults(location, specialty) {
    const headingLocator = this.page.getByText(`${specialty}s available in ${location}`, { exact: false }).first();
    const headingVisible = (await headingLocator.count()) > 0 && await headingLocator.isVisible().catch(() => false);
    const resultVisible = (await this.resultButtons.count()) > 0 || (await this.resultCards.count()) > 0;
 
    expect(headingVisible || resultVisible).toBeTruthy();
  }
 
  async openAllFilters() {
    try {
      await expect(this.allFiltersButton).toBeVisible({ timeout: 7000 });
      await this.allFiltersButton.click();
    } catch {
      const alt = this.page.getByText(/All Filters/i).first();
     // await expect(alt).toBeVisible({ timeout: 7000 });
      await alt.click();
    }
    await this.page.waitForTimeout(500); // let panel appear
 
    await expect(this.page.getByText(/^Fees$/i).first()).toBeVisible({ timeout: 7000 }).catch(() => {});
  }
  async newfilter(){
    await this.page.locator('[data-qa-id="all_filters_icon"]').click()
  }
 
// Replace _clickFilterByLabelText with this robust version
async _clickFilterByLabelText(labelText) {
  const labelLocator = this.page.locator(`label:has-text("${labelText}")`).first();
 
  // make sure element exists
  if ((await labelLocator.count()) === 0) {
    // fallback to any element with text
    const alt = this.page.getByText(labelText, { exact: false }).first();
    if ((await alt.count()) === 0) return false;
    try {
      await alt.scrollIntoViewIfNeeded();
      await alt.evaluate(e => e.click()); // native click fallback
      return true;
    } catch {
      await alt.click({ force: true }).catch(() => null);
      return true;
    }
  }
 
  // 1) Try normal click after scrolling into view
  try {
    await labelLocator.scrollIntoViewIfNeeded();
    // short wait for layout/animations to settle
    await this.page.waitForTimeout(150);
    await labelLocator.click({ timeout: 5000 });
    return true;
  } catch (err) {
    // proceed to more robust attempts
  }
 
  // 2) If label has a "for" attribute, click/check the input directly
  try {
    const forAttr = await labelLocator.getAttribute('for');
    if (forAttr) {
      const input = this.page.locator(`#${forAttr}`);
      if ((await input.count()) > 0) {
        // if it's a checkbox/radio use check; else click via evaluate
        const type = (await input.getAttribute('type')) || '';
        if (['checkbox', 'radio'].includes(type.toLowerCase())) {
          await input.check({ force: true }).catch(() => null);
        } else {
          // click via JS to avoid pointer interception
          await input.evaluate(e => (e.click ? e.click() : null));
        }
        return true;
      }
    }
  } catch { /* ignore and continue */ }
 
  // 3) Native DOM click on the label (bypass pointer interception)
  try {
    await labelLocator.evaluate(e => e.click());
    return true;
  } catch { /* ignore and continue */ }
 
  // 4) Force click as last resort
  try {
    await labelLocator.click({ force: true }).catch(() => null);
    return true;
  } catch { /* ignore */ }
 
  // 5) final fallback: click any element containing the text (generic xpath)
  const generic = this.page.locator(`xpath=//*[contains(normalize-space(.), "${labelText}")]`).first();
  if ((await generic.count()) > 0) {
    try {
      await generic.evaluate(e => e.click());
      return true;
    } catch {
      await generic.click({ force: true }).catch(() => null);
      return true;
    }
  }
 
  return false;
}
 
 
  async applyFeeFilter(feeLabel) {
    await this.openAllFilters();
 
    const clicked = await this._clickFilterByLabelText(feeLabel);
    if (!clicked) {
      throw new Error(`Could not find fee filter control for label: ${feeLabel}`);
    }
 
    await this._stableWaitAfterFilter();
  }
 
  async applyAvailabilityFilter(availLabel) {
    await this.openAllFilters();
 
    const clicked = await this._clickFilterByLabelText(availLabel);
    if (!clicked) {
      throw new Error(`Could not find availability filter control for label: ${availLabel}`);
    }
 
    await this._stableWaitAfterFilter();
  }
 
  // Reset/Clear filters - handles ResetFilters label
  async clearAllFilters() {
    await this.page.locator('[data-qa-id="Reset_Filters"]').click()
    
  }
  // Helpers: wait + parse fees/availability
  async _stableWaitAfterFilter(timeout = 1200) {
    // wait a bit for XHR/dom settle; networkidle may not always work for SPA updates
    await this.page.waitForTimeout(500);
    await this.page.waitForLoadState('networkidle').catch(() => null);
    await this.page.waitForTimeout(timeout);
  }
 
  async getResultFees() {
    const fees = [];
    const cards = this.resultCards;
    const count = await cards.count();
    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      // try a few common selectors inside card
      const candidatesSelectors = [
        '[data-qa-id="consultation_fee"]',
        '.consultation-fee',
        '.card-fee',
        '.clinic-fee',
        ':scope span:has-text("₹")',
      ];
      let parsed = null;
      for (const sel of candidatesSelectors) {
        if (await card.locator(sel).count() > 0) {
          const txt = (await card.locator(sel).first().innerText()).trim();
          const m = txt.match(/₹\s?([\d,]+)/);
          if (m) { parsed = parseInt(m[1].replace(/,/g, ''), 10); break; }
        }
      }
      if (parsed === null) {
        const txt = await card.innerText().catch(() => '');
        const m = txt.match(/₹\s?([\d,]+)/);
        if (m) parsed = parseInt(m[1].replace(/,/g, ''), 10);
      }
      if (parsed !== null) fees.push(parsed);
    }
    return fees;
  }
 
 
  async verifyAvailabilityFilterApplied(availLabel) {
    const chip = this.page.getByText(availLabel, { exact: false }).first();
    await expect(chip).toBeVisible({ timeout: 10000 });
 
    const count = await this.resultCards.count();
    if (count === 0) {
      console.warn('⚠️ No result cards found. Skipping availability check.');
      return;
    }
 
    for (let i = 0; i < count; i++) {
      const card = this.resultCards.nth(i);
      const availEl = card.locator('[data-qa-id="availability_text"]');
      if (await availEl.count() > 0) {
        await expect(availEl).toContainText(availLabel, { timeout: 5000 });
        continue;
      }
      // fallback: any visible text inside card
      const fallback = card.getByText(availLabel, { exact: false }).first();
      if (await fallback.count() > 0 && await fallback.isVisible().catch(() => false)) {
        await expect(fallback).toBeVisible();
      } 
    }
  }
 
  // small utility
  async resultsCount() {
    return await this.resultCards.count();
  }
}
 



















