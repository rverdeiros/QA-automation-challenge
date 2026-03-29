import { test, expect } from '@playwright/test'
import userData from './fixtures/ui-test-data.json'
import LoginPage from './pages/LoginPage/loginPage'
import InventoryPage from './pages/InventoryPage/inventoryPage'
import CartPage from './pages/CartPage/cartPage'
import CheckoutInformationPage from './pages/CheckoutInformationPage/checkoutInformationPage'
import CheckoutOverviewPage from './pages/CheckoutOverviewPage/checkoutOverviewPage'
import CheckoutCompletePage from './pages/CheckoutCompletePage/checkoutCompletePage'

test.describe('saucedemo UI', () => {
  const baseUrl = userData.ui_test_base_url
  const validCredentials = userData.ui_test_valid_credentials

  let loginPage: LoginPage
  let inventoryPage: InventoryPage
  let cartPage: CartPage
  let checkoutInformationPage: CheckoutInformationPage
  let checkoutOverviewPage: CheckoutOverviewPage
  let checkoutCompletePage: CheckoutCompletePage

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    inventoryPage = new InventoryPage(page)
    cartPage = new CartPage(page)
    checkoutInformationPage = new CheckoutInformationPage(page)
    checkoutOverviewPage = new CheckoutOverviewPage(page)
    checkoutCompletePage = new CheckoutCompletePage(page)

    await page.goto(baseUrl)
    await expect(page).toHaveURL(baseUrl)
    await expect(page.locator('[data-test="login-container"]')).toBeVisible()
  })

  test('Should add two items to cart and complete order transaction', async () => {
    await loginPage.loginUser(validCredentials.username, validCredentials.password)

    const firstItemName = await inventoryPage.addProductToCart(0)
    const secondItemName = await inventoryPage.addProductToCart(1)

    await inventoryPage.goToCart()
    await cartPage.assertCartPageIsVisible()
    await cartPage.assertCartContainsExpectedProducts([firstItemName, secondItemName])

    await cartPage.clickCheckoutButton()
    await checkoutInformationPage.assertCheckoutInformationPageIsVisible()

    await checkoutInformationPage.submitCheckoutInformationAndContinue(userData.ui_test_checkout_information)
    await checkoutOverviewPage.assertCheckoutOverviewPageIsVisible()

    await checkoutOverviewPage.finishOrder()
    await checkoutCompletePage.assertOrderCompletedSuccessfully()
  })
})
