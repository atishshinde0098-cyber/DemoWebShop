class pim_module
{
    constructor(page)
    {
        this.pim = page.getByRole("link",{name : "PIM"})
        this.addEmployee = page.getByRole("link", {name: "Add Employee"})
        this.ename = page.getByPlaceholder("First Name")
        this.lname = page.getByPlaceholder("Last Name")
        this.eId = page.locator('(//input[@class="oxd-input oxd-input--active"])[2]')
       this.rdbutton = page.locator('[class="oxd-switch-input oxd-switch-input--active --label-right"]')
        this.uname = page.locator('(//input[@autocomplete="off"])[1]')
        this.pass = page.locator('(//input[@type="password"])[1]')
        this.confpass = page.locator('(//input[@type="password"])[2]')
       this.button = page.getByRole("button",{name: " Save "})

    }
}
export default pim_module