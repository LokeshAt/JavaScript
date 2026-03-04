import {test,expect} from '@playwright/test'
test("login using xpath",async({page})=>{
    await page.goto("https://www.facebook.com/")
    await page.locator("//input[@name='email']").fill("lokeshlokii2908@gmail.com")
    await page.locator("//input[@id='pass']").fill("12345678")
    await page.locator("//button[text()='Log in']").click()
    await page.waitForTimeout(3000)

    
})
test("login using xpaths",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@name='username']").fill("Admin")
    await page.locator("//input[@name='password']").fill("admin123")
    await page.locator("//button[text()=' Login ']").click()
    await page.waitForTimeout(3000)

})