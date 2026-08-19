class RegisterPage {
  constructor(page) {
    this.page = page;

    this.genderMale = page.locator('#gender-male');
    this.firstName = page.locator('#FirstName');
    this.lastName = page.locator('#LastName');
    this.email = page.locator('#Email');
    this.password = page.locator('#Password');
    this.confirmPassword = page.locator('#ConfirmPassword');
    this.registerButton = page.locator('#register-button');
    this.successMessage = page.locator('.result');
  }

  async registerUser(fname, lname, email, pwd) {
    await this.genderMale.check();
    await this.firstName.fill(fname);
    await this.lastName.fill(lname);
    await this.email.fill(email);
    await this.password.fill(pwd);
    await this.confirmPassword.fill(pwd);
    await this.registerButton.click();
  }
}

export default RegisterPage;