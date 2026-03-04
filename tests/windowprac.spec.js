import {test,expect, chromium} from '@playwright/test'

test("window handling",async({page})=>{
    const browser=await chromium.launch()
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.flipkart.com/")
    page.waitForTimeout(4000)
    console.log(await page.title())
    const [newPage]=await Promise.all([
        context.waitForEvent("page"),page.locator('//img[@alt="Electronics"]').click()])

})