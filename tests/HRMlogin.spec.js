import {test,expect} from "@playwright/test"
import hrm_loginpage from "../POM/Hrmloginpage.page"
import Hrmlogindata from "../playwright-project/Test Data/Hrmlogindata.json"

test("HRM login",async({page})=>
{
    let lpage = new hrm_loginpage(page)

    let url = Hrmlogindata.url
    let usn = Hrmlogindata.un
    let pwd = Hrmlogindata.pwd

    await page.goto(url)
    await lpage.usern.fill(usn)
    await lpage.pass.fill(pwd)
    await lpage.lbutton.click()
    await page.waitForTimeout(3000)
    
})