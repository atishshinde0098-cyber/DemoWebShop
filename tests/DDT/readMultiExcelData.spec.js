import {test} from "@playwright/test"
import Excel from "exceljs"
import path from "path"

test("read multiple data",async({page})=>
{
    // create workbook
    let book = new Excel.Workbook;
    // read excel file from excel 
    await book.xlsx.readFile(path.join(__dirname,"../../playwright-project/Test Data/ExcelData.xlsx"))
    // get wooksheet from excel 
   let sheet = await book.getWorksheet("Sheet4")

   for(let row=1; row<=sheet.actualRowCount; row++)
   {
    for(let col=1; col<=sheet.actualRowCount; col++)
    {
       let data = sheet.getRow(row).getCell(col).toString()
       console.log(data)
    }
   }

})