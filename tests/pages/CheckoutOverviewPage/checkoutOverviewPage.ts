import { expect, type Page } from '@playwright/test'

class CheckoutOverviewPage {
  constructor(private page: Page) {
    this.page = page
  }

  async isCheckoutOverviewPageVisible() {
    return await this.page.locator('span.title[data-test="title"]:has-text("Checkout: Overview")').isVisible()
  }

  async clickFinishButton() {
    await this.page.locator('button:has-text("Finish")').click()
  }

  async assertCheckoutOverviewPageIsVisible() {
    expect(await this.isCheckoutOverviewPageVisible()).toBeTruthy()
  }

  async finishOrder() {
    await this.clickFinishButton()
  }
}

export default CheckoutOverviewPage
