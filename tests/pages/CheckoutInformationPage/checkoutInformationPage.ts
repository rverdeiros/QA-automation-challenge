import { expect, type Page } from '@playwright/test'

class CheckoutInformationPage {
  constructor(private page: Page) {
    this.page = page
  }

  async isCheckoutInformationPageVisible() {
    return await this.page
      .locator('span.title[data-test="title"]:has-text("Checkout: Your Information")')
      .isVisible()
  }

  async fillForm(userData: { firstName: string, lastName: string, postalCode: string }) {
    await this.page.locator('[data-test="firstName"]').fill(userData.firstName)
    await this.page.locator('[data-test="lastName"]').fill(userData.lastName)
    await this.page.locator('[data-test="postalCode"]').fill(userData.postalCode)
  }

  async clickContinueButton() {
    await this.page.locator('[data-test="continue"]').click()
  }

  async assertCheckoutInformationPageIsVisible() {
    expect(await this.isCheckoutInformationPageVisible()).toBeTruthy()
  }

  /** fillForm + clickContinue — same steps as calling both in sequence. */
  async submitCheckoutInformationAndContinue(userData: { firstName: string, lastName: string, postalCode: string }) {
    await this.fillForm(userData)
    await this.clickContinueButton()
  }
}

export default CheckoutInformationPage
