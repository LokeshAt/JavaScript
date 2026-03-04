import {test,expect} from '@playwright/test'

test("page navigation", async ({page})=>{
    await page.goto("https://letcode.in/frame")
    await page.waitForTimeout(5000)

    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(5000)
    await page.goBack()
    await page.waitForTimeout(5000)
    await page.goForward()
    await page.waitForTimeout(5000)
    

})