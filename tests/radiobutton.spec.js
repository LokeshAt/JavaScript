import {test,expect} from '@playwright/test'
test("radio button", async({page})=>{
    await page.goto("https://letcode.in/radio")
    await page.locator("//input[@id='yes']").check()
    await page.locator("//input[@id='two']").check()
    await page.locator("//input[@id='bug']").check()
    await page.locator("//input[@id='notfoo']").check()
    await page.locator("//input[@id='going']").check()
    await page.locator("//label[text()=' Remember me ']").check()
    await page.locator("//label[text()=' I agree to the ']").check()


            await page.pause()





})