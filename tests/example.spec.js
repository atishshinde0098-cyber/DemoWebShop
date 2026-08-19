import {test} from "@playwright/test"

test("getbymethod",async({page})=>{
   page.setDefaultNavigationTimeout(2000)
   await page.goto("https://www.amazon.in/")
   await page.getByPlaceholder("Search Amazon.in").fill("shoes")
   await page.waitForTimeout(3000)
  let text = await page.locator('[class="left-pane-results-container"]').allTextContents()
  console.log(text)
   await page.waitForTimeout(3000)

})
