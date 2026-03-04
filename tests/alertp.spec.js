import {test,expect} from '@playwright/test'

test("handling simple alert",async({page})=>{
    await page.goto('https://letcode.in/alert')

    page.on('dialog',async dialog=>{
        console.log(dialog.type())
        await dialog.accept()
    })
        await page.click("//button[@id='accept']")
    
})
test('confirm alert',async({page})=>{
    await page.goto('https://letcode.in/alert')
        page.on('dialog',async dialog=>{
            console.log(dialog.type())
            dialog.dismiss()

        })
        await page.click("//button[@id='confirm']")
        //await page.getByRole('button',{type :'submit'}).click()



})
test.only('prompt alert',async({page})=>{
    await page.goto('https://letcode.in/alert')
    page.on('dialog',async dialog=>{
            console.log(dialog.type())
            dialog.accept('lokii')

})
await page.click("//button[@id='prompt']")
expect (page.locator('#myName')).toHaveText('Your name is: lokii')
await page.pause()


})
test('modern alert',async({page})=>{
    await page.goto('https://letcode.in/alert')
    page.on('dialog',async dialog=>{
        console.log(dialog.type())


    })
    await page.click('#modern')
    expect(page.locator('//p[@class="title"]')).toHaveText('Modern Alert - Some people address me as sweet alert as well ')
    
    //await page.pause()
})
