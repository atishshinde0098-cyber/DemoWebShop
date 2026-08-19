import {test} from "@playwright/test"
import Excel from "exceljs"
import path from "path"

test("read single data",async({page})=>
{
    // 
    let book = new Excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../playwright-project/Test Data/ExcelData.xlsx"))
    let sheet = await book.getWorksheet("Sheet3")
   let data = await sheet.getRow(1).getCell(1).value
   console.log(data)


})