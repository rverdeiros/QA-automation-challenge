import { expect, type Page } from '@playwright/test'

class LoginPage {
  constructor(private page: Page) {
    this.page = page
  }

  async fillLoginForm(username: string, password: string) {
    await expect(this.page.locator('[data-test="login-container"]')).toBeVisible()

    await this.page.locator('[data-test="username"]').fill(username)
    await this.page.locator('[data-test="password"]').fill(password)
  }

  async clickLoginButton() {
    await this.page.locator('[data-test="login-button"]').click()
  }

  async loginUser(username: string, password: string) {
    await this.fillLoginForm(username, password)
    await this.clickLoginButton()
  }
}

export default LoginPage
