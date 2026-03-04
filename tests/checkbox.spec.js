import {test,expect} from '@playwright/test'
test.only("radio button", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//input[@id='female']").check()
    await expect(page.locator("//input[@id='female']")).toBeChecked()
    //page.waitForTimeout(5000)
    await page.locator("//input[@id='female']").uncheck()
    await page.pause()

})
test("check box", async({page})=>{
        await page.goto("https://testautomationpractice.blogspot.com/")
        await page.locator("//input[@id='monday']").check()
        await expect(page.locator("//input[@id='monday']")).toBeChecked()
        await page.locator("//input[@id='monday']").uncheck()

        const locate=["//input[@id='monday']","//input[@id='wednesday']","//input[@id='friday']"]

        for(let print of locate){
            await page.locator(print).check()
            await expect(page.locator(print)).toBeChecked()
        }
        await page.pause()



})

