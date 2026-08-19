import {test} from "@playwright/test"
import Excel from "exceljs"
import Path from "path"


test("read application from excel file", async({page})=>{

   // create workbook from excel file 
    let book = new Excel.Workbook;

    // read the file from excel 
    await book.xlsx.readFile(Path.join(__dirname, "../../playwright-project/Test Data/ExcelData.xlsx"))

    // get sheet 
    let sheet = await book.getWorksheet("Sheet6")

    let all_data = []
    for(let row=1; row<=sheet.actualRowCount; row++)
    {
        let r = sheet.getRow(row)
        let url = r.getCell(url)
        let usn = r.getCell(usn)
        let pwd = r.getCell(pwd)
        
        all_data.push({url:url, usn:usn, pwd:pwd})

    }
    console.log(all_data)
})