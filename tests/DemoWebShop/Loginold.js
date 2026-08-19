import HomePage from "../../page/HomePage"
import LoginPage from "../../page/LoginPage"
import LogoutPage from "../../page/LogoutPage"
import usersData from "../../playwright-project/test-Data/usersData.json"

test("Users login", async({page})=>
{
    const home = new HomePage(page)
    const login = new LoginPage(page)
    const logout = new LogoutPage(page)

    const user = usersData[0].user1

    // open home page 
    await home.goto()

     // Login
    await home.openLogin();
    await login.login(user.Email, user.Password);
    await page.waitForTimeout(3000)

    // logout
    await logout.logout()
    await expect(logout.loginLink).toBeVisible();

})
