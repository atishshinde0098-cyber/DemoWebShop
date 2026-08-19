import GenericUtils from "../utils/GenericUtils";

export default class CartPage {
  constructor(page) {
    this.page = page;
    this.generic = new GenericUtils(page)

    this.shoppingCart = page.locator('(//span[@class="cart-label"])[1]')
    this.checkBox = page.locator('(//input[@type="checkbox"])[2]')
    this.checkoutButton = page.getByRole("button",{name: "Checkout"})
  
  }

  async openCart() 
  {
    await this.generic.clickOnElement(this.shoppingCart)
  }

  async clickOnCheckBox()
  {
    await this.generic.clickOnElement(this.checkBox)
  }

  async clickOnCheckout()
  {
    await this.generic.clickOnElement(this.checkoutButton)
  }
}

