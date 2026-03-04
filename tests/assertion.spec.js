import {test,expect} from '@playwright/test'
test("built-in assertion",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/") 
    //await page.locator("//input[@name='username']").fill("student")
    //await expect(page.locator("//input[@name='username']")).toHaveValue("student")
    //await page.locator("//input[@name='password']").fill("12345")
    //await page.locator("//button[@id='submit']").click()
    //await page.pause()
    //await expect (page.locator("//div[@id='error']")).toBeVisible()

        //await page.locator("//input[@name='username']")
        //await expect (page.locator("//input[@name='username']")).toBeEmpty()
        //await page.locator("//input[@name='password']").fill("Password123")
        //await page.locator("//button[@id='submit']").click()
        //await page.pause()
        //await expect (page.locator("//div[@id='error']")).toHaveText("Your username is invalid!")
        await page.locator("//input[@name='username']").fill("student")
        await page.locator("//input[@name='password']").fill("Password123")
        await page.locator("//button[@id='submit']").click()
        //await page.pause()
        await expect (page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/")
        //await expect(page).toHaveTitle("Practice Test Automation")
        await expect (page.locator("//h1")).toBeVisible()
        await expect (page.locator("//h1")).toHaveText("Logged In Successfully")
        await expect (page.locator("//h1")).toContainText("Logged In")















    
    
    


})
