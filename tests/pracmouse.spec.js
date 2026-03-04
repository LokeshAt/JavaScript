import {test,expect} from '@playwright/test'

test("mouse actions",async({page})=>{
    await page.goto("https://www.flipkart.com/")
    
    await page.locator('//input[@title="Search for Products, Brands and More"]').fill('mobiles')
    //await page.pause()
    await page.keyboard.press('Enter')
    await page.pause()


    
})