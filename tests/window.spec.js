import {test,expect, chromium} from '@playwright/test'

test("multiple tabs", async()=>{
    const browser=await chromium.launch()
    const context=await browser.newContext()
    const page1=await context.newPage()
    const page2=await context.newPage()

    await page1.goto("https://ui.vision/demo/webtest/frames/")
    await page1.waitForTimeout(5000)
    console.log(await page1.title())

    await page2.goto("https://support.orangehrm.com/portal/en/signin")
    await page2.waitForTimeout(5000)
    console.log(await page2.title())
})

test.only("handling multiple tabs", async()=>{
    const browser=await chromium.launch()
    const context=await browser.newContext()
    const page=await context.newPage()

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.waitForTimeout(5000)
    console.log(await page.title())
    const [newPage]=await Promise.all([
        context.waitForEvent("page"),
        page.locator("//a[text()='OrangeHRM, Inc']").click()
    ])
    await newPage.waitForLoadState()
    console.log(await newPage.title())
})