
import GenericUtils from "../utils/GenericUtils";

export default class HomePage 
{
  constructor(page)
 {
    this.page = page;
    this.generic = new GenericUtils(page)

    this.registerLink = page.getByRole("link",{name: "Register"})
    this.loginLink = page.getByRole("link", {name: "Log in"})
    this.apparelLink = page.getByRole('link', { name: 'Apparel & Shoes' }).first();
    this.logoutLink = page.getByRole("link", {name:"Log out"})
  }

  async openHomePage() 
  {
    await this.generic.navigateTo()
  }

  async clickLogin() 
  {
    await this.generic.clickOnElement(this.loginLink)
  }
  async openRegister() 
  {
    await this.registerLink.click();
  }

  async openApparel() 
  {
    await this.generic.clickOnElement(this.apparelLink)
  }

  
}

