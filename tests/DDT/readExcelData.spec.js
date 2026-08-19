import {test} from "@playwright/test"
import Excel from 'exceljs';
import path from "path";

// test("read single data",async({page})=>{

//    let book = new Excel.Workbook();
//    await book.xlsx.readFile(path.join(__dirname,"../../playwright-project/Test Data/ExcelData.xlsx"))
//    let sheet = await book.getWorksheet("Sheet1")
//    let data = await sheet.getRow(1).getCell(1).toString()
//    console.log(data)

// })

// test.only("read multi data",async({page})=>{

//   let book = new Excel.Workbook()
//   await book.xlsx.readFile(path.join(__dirname,"../../playwright-project/Test Data/ExcelData.xlsx"))
//   let sheet = await book.getWorksheet("Sheet1");
//   for(let row=1; row<=sheet.actualRowCount; row++)
//   {
//     for(let c=1; c<=sheet.actualRowCount; c++)
//     {
//       let data = sheet.getRow(row).getCell(c).toString()
//       console.log(data)
//     }
//   }
// })



test("pass data to app", async ({page}) => {

let book =new Excel.Workbook()
await book.xlsx.readFile(path.join(__dirname,"../../playwright-project/Test Data/ExcelData.xlsx"))
let sheet =await book.getWorksheet("Sheet2")
  let allData =[]
for(let r=1;r<=sheet.actualRowCount;r++)
{

  let row=sheet.getRow(r)
  let url=row.getCell(1).toString()
  let user=row.getCell(2).toString()
  let pwd=row.getCell(3).toString()
  allData.push({url:url,user:user,pwd:pwd})
}
 console.log(allData)
 for(let d of allData)
 {
    await page.goto(d.url)
    await page.locator("input#username").fill(d.user)
    await page.locator("input#password").fill(d.pwd)
    await page.getByRole("button",{name:"Submit"}).click()
    let text = await page.locator("h1").textContent()
    console.log(text)
    let text1 = await page.locator("div").textContent()
    console.log(text1)
    await page.waitForTimeout(3000)
 }
 
});