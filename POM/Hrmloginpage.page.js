class hrm_loginpage
{
    constructor(page)
    {
        this.usern = page.getByPlaceholder("Username")
        this.pass = page.getByPlaceholder("Password")
        this.lbutton = page.getByRole("button",{name:" Login "})
    }

}
export default hrm_loginpage