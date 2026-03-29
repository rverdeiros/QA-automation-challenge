import { expect, type Page } from '@playwright/test'

class CheckoutCompletePage {
  constructor(private page: Page) {
    this.page = page
  }

  async isCheckoutCompletePageVisible() {
    return await this.page.locator('span.title[data-test="title"]:has-text("Checkout: Complete!")').isVisible()
  }

  async isConfirmationMessageVisible() {
    return await this.page.locator('h2[data-test="complete-header"]:has-text("Thank you for your order!")').isVisible()
  }

  /** Both validations that were in the spec: complete page + thank-you header. */
  async assertOrderCompletedSuccessfully() {
    expect(await this.isCheckoutCompletePageVisible()).toBeTruthy()
    expect(await this.isConfirmationMessageVisible()).toBeTruthy()
  }
}

export default CheckoutCompletePage
