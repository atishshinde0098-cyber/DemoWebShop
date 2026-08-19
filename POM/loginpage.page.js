class loginpage{
    constructor(page) //locators
    {

      this.username =  page.locator("input#username")
      this.password =  page.locator("input#password")
      this.submitbutton =  page.getByRole("button",{name: "Submit"})

    }
}

export default loginpage