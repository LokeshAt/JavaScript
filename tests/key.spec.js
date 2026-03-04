import {test,expect} from '@playwright/test'

test('key board action',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#name').fill('lokesh')
    //a
    await page.keyboard.press('Tab')
    await page.keyboard.type('lokeshsdet@gmail.com')
    await page.keyboard.press('Control+A')
    await page.keyboard.press('Delete')
    await page.keyboard.press('Tab')

    await page.pause()

})