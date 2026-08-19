import {test} from "@playwright/test"
import fs from "fs"

let datafile = fs.readFileSync("C:/Users/Admin/OneDrive/Desktop/Playwright/playwright-project/Test Data/Singlesetdata.json")
let data = JSON.parse(datafile)

test("datajson", async({page})=>{

    console.log(data.greet)
})