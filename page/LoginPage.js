import GenericUtils from "../utils/GenericUtils";

export default class LoginPage 
{
  constructor(page) {
    this.page = page;
    this.generic = new GenericUtils(page)

    this.email = page.locator('#Email');
    this.password = page.locator('#Password');
    this.loginButton = page.locator('input[value="Log in"]');
  }

  async login(email, password) 
  {
    await this.generic.enterTextField(this.email, email)
    await this.generic.enterTextField(this.password, password)
    await this.generic.clickOnElement(this.loginButton)
  }
}

