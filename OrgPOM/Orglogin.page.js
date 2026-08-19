class orglogin
{
    constructor(page)
    {
        this.uname = page.getByPlaceholder("Username")
        this.pass = page.getByPlaceholder("Password")
        this.submit = page.getByRole("button",{name: " Login "})
        
    }

}
export default orglogin