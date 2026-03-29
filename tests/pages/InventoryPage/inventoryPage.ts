import { expect, type Page } from '@playwright/test'

class InventoryPage {
  constructor(private page: Page) {
    this.page = page
  }

  async isInventoryPageVisible() {
    return await this.page.locator('[data-test="inventory-container"]').isVisible()
  }

  getInventoryItem(index: number) {
    return this.page.locator('[data-test="inventory-item"]').nth(index)
  }

  async getInventoryItemName(index: number) {
    return this.page.locator('[data-test="inventory-item-name"]').nth(index).innerText()
  }

  async addToCart(index: number) {
    await this.getInventoryItem(index)
      .locator('button:has-text("Add to cart")')
      .click()
  }

  async isRemoveFromCartButtonVisible(index: number) {
    return await this.getInventoryItem(index)
      .locator('button:has-text("Remove")')
      .isVisible()
  }

  /** Adds a product to the cart and returns the name of the product. */
  async addProductToCart(index: number): Promise<string> {
    const productName = await this.getInventoryItemName(index)
    await this.addToCart(index)
    expect(await this.isRemoveFromCartButtonVisible(index)).toBeTruthy()
    return productName
  }

  async goToCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click()
  }
}

export default InventoryPage
