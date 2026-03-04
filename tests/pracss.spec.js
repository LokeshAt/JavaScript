import {test,expect} from '@playwright/test'

test('page screenshot',async({page})=>{
    await page.goto('https://www.amazon.in/')
    await page.screenshot({path:'tests/screeshot.js/'+'Homepage.png'})
})

test('full page screenshot',async({page})=>{
    await page.goto('https://www.amazon.in/')
    await page.screenshot({path:'tests/screeshot.js/'+'fullpage.png',fullPage:true})
})

test.only('particular element screenshot',async({page})=>{
    await page.goto('https://www.amazon.in/')
    await page.locator('//img[@alt="iPhone 15"]').screenshot({path:'tests/screeshot.js/'+'iphone.png'})
})