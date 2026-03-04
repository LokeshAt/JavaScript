import {test, expect} from '@playwright/test'

test("try to visit facebook", async ({page})=>{

    await page.goto("https://www.facebook.com/")
    await page.locator("#email").fill("lokeshlokii2908@gmail.com")
    await page.locator("#pass").fill("12345678")
    await page.locator('[type="submit"]').click()

})
test("try to visit orange hrm",async ({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("[name='username']").fill("Admin")
    await page.locator("[name='password']").fill("admin123")
    await page.locator("[type='submit']").click()
})

