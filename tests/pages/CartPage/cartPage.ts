import { expect, type Page } from '@playwright/test'

class CartPage {
  constructor(private page: Page) {
    this.page = page
  }

  async isCartPageVisible() {
    return await this.page.locator('span.title[data-test="title"]:has-text("Your Cart")').isVisible()
  }

  get cartLineItems() {
    return this.page.locator('[data-test="inventory-item"]')
  }

  getCartItem(index: number) {
    return this.cartLineItems.nth(index)
  }

  async clickCheckoutButton() {
    await this.page.locator('button:has-text("Checkout")').click()
  }

  async assertCartPageIsVisible() {
    expect(await this.isCartPageVisible()).toBeTruthy()
  }

  /**
   * Verify the quantity of items in the cart and the name of each item.
   */
  async assertCartContainsExpectedProducts(productNames: string[]) {
    await expect(this.cartLineItems).toHaveCount(productNames.length)
    for (let i = 0; i < productNames.length; i++) {
      await expect(this.getCartItem(i)).toContainText(productNames[i])
    }
  }
}

export default CartPage
