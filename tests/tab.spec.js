import {test} from "@playwright/test"

test("new tab",async({browser})=>{

const context = await browser.newContext()
const page = await context.newPage()
await page.goto("https://www.amazon.com/s?k=shoes")
const [page2]=await Promise.all([

    page.context().waitForEvent('page'),
    page.click('//span[contains(.,"Sneaker")]')
]);
  await page.waitForTimeout(3000)
  console.log(await page2.url())

})



test.only("new tab1", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.amazon.com/s?k=shoes");
       await page.waitForTimeout(4000)
    const [page2] = await Promise.all([
        page.context().waitForEvent('page'),
        page.locator('//span[contains(text(),"Sneaker")]').first().click({timeout:3000})
    ]);
    await page2.waitForTimeout(4000)
    await page2.waitForLoadState();
    

    console.log(await page2.url());

});