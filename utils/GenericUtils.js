import userD from "../playwright-project/test-Data/userD.json"

export default class GenericUtils
{
    constructor(page)
    {
        this.page = page;
    }

    async navigateTo()
    {
        await this.page.goto(userD.url)
    }

    async clickOnElement(element)   // click
    {
        await element.click()
    }

    async enterTextField(element, input)   // fill 
    {
        await element.fill(input)
    }


}