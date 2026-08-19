import {test} from "@playwright/test"
import loginpage from "../POM/loginpage.page"
import logindata from "../playwright-project/Test Data/logindata.json"

test("login",async({page})=>
{
 let lpage =new loginpage(page)
  let url=logindata.url
  let pwd=logindata.pwd
  let un=logindata.un


    await page.goto(url)
   await lpage.username.fill(un)
   await lpage. password.fill(pwd)
    await lpage.submitbutton.click()
    await page.waitForTimeout(3000)

})