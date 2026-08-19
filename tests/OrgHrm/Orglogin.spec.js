import {test, expect} from "@playwright/test"
import orglogin from "../../OrgPOM/Orglogin.page"
import OrgloginData from "../../playwright-project/Input Data/OrgloginData.json"
import OrgPim from "../../OrgPOM/OrgPim.page.js"
import OrgEmpData from "../../playwright-project/Input Data/OrgEmpData.json"

test("orglogin", async({page})=>
{                                         
    let loginpage = new orglogin(page)
    let pimpage = new OrgPim(page)

    const logindata = 
    [
        OrgloginData[0].valid

    ]
   

    for(let d of logindata)
    {
   
      console.log("Url:", d.url)
    
      await page.goto(d.url)
      await page.waitForTimeout(3000)
      await loginpage.uname.fill(d.un)
      await loginpage.pass.fill(d.pwd)
      await loginpage.submit.click()
       
      let title = await page.title();
  
    console.log("Title: ",title)
    if(title === "OrangeHRM")
    {
        console.log("....login sucessfull.....")

        const Employee = OrgEmpData[0].emp1
        for(let e of Employee)
        {
            await pimpage.pim.click()
            await pimpage.addEmployee.click()
            await page.waitForTimeout(3000)
            await pimpage.ename.fill(e.empname)
            await pimpage.lname.fill(e.empLname)
            await pimpage.eId.fill(e.eId)
            await pimpage.rdbutton.click()
            await pimpage.uname.fill(e.empUsername)
            await pimpage.pass.fill(e.empPass)
            await pimpage.confpass.fill(e.empConfpass)
            await pimpage.button.click()
        }
    }
    else
    {
        console.log("....Invalid....")
    }
    
  }
  await page.waitForTimeout(3000)

})