import { test,expect,chromium } from "@playwright/test";

test('Handling windows',async({})=>{
    const browser= await chromium.launch()
    const context= await browser.newContext()
    const page= await context.newPage()
    await page.goto('https://www.orangehrm.com/')
    //expect (page).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')
   // const PagePromise=context.waitForEvent('page')
    await page.locator("//button[text()='Contact Sales']").click()
    //const newpage =await PagePromise()

})
