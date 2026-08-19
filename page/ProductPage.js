import GenericUtils from "../utils/GenericUtils";

export default class ProductPage 
{
    constructor(page) {
    this.page = page;
    this.generic = new GenericUtils()

    this.product = page.getByRole("link", { name: "Blue Jeans" }).first();
    this.addToCartButton = page.locator('[id="add-to-cart-button-36"]');
    this.successBar = page.locator('.bar-notification');
  }

  async clickOnProduct()
  {
    await this.generic.clickOnElement(this.product)
    await this.generic.clickOnElement(this.addToCartButton)
    
  }

}

