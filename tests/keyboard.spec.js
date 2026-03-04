import{test,expect} from '@playwright/test'

test.only('keyboard action',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('//input[@id="name"]').fill('lokii@gmail.com')
    await page.keyboard.press('Control+A')
    page.waitForTimeout(3000)
    await page.keyboard.press('Control+C')
    page.waitForTimeout(3000)
    await page.keyboard.down('Tab')
    page.waitForTimeout(3000)
    await page.keyboard.press('Control+V')
    page.waitForTimeout(3000)
    
    await page.keyboard.press('Shift+Tab')
    page.waitForTimeout(3000)
    await page.keyboard.insertText('lokii')
    await page.pause()

})

test('key',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('//input[@id="name"]').click()
    await page.keyboard.down('Tab')
    await page.keyboard.down('Tab')
    await page.keyboard.insertText('6384952171')
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.insertText('lokii')
    await page.waitForTimeout(5000)


})