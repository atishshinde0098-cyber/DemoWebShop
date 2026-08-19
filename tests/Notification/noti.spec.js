import {test,expect} from "@playwright/test"
import { permission } from "node:process"

test("noti",async({browser})=>{

    let context = await browser.newContext(permissions:['notification'])
    let page = await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
    await page.getByRole("button",{name:"Notification"}).click()
    
    let result = await page.evaluate(()=>{

        return Notification.requestPermission()

    })
    console.log('permission: ${result}')

})