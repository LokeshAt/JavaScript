import {test,expect} from '@playwright/test'

test('for practice',async({page})=>{
    await page.goto('https://www.flipkart.com/')
    await page.waitForTimeout(5000)
    await page.hover('//span[text()="Home & Furniture"]')
    await page.waitForTimeout(5000)
})