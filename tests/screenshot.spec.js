import {test,expect} from '@playwright/test'

test('page screenshot',async({page})=>{
    await page.goto('https://www.amazon.in/')
    await page.screenshot({path:'tests/screeshot.js/'+'Homepage.png'})
})
test('full page screenshot',async({page})=>{
     await page.goto('https://www.amazon.in/')
     await page.screenshot({path:'tests/screeshot.js/'+'full page.png',fullPage:true})

})
test.only('screen shot particular element',async({page})=>{
    await page.goto('https://www.amazon.in/')
    const element=await page.locator("//span[text()='Explore more'][1]")
    await element.screenshot({path:'tests/screeshot.js/'+'element.png'})
    
})