import {test} from "@playwright/test"
import Excel from "exceljs"
import path from "path"

test("pass data to app", async ({page}) => {

    let book =new Excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../playwright-project/Test Data/ExcelData.xlsx"))
    let sheet =await book.getWorksheet("Sheet5")
    if(!sheet)
    {
        sheet = book.addWorksheet("Sheet5")
    }
    sheet.getRow(1).getCell(1).value="abhi"
    await book.xlsx.writeFile(path.join(__dirname,"../../playwright-project/Test Data/ExcelData.xlsx"))
})