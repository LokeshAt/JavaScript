import {test,expect} from '@playwright/test'

//test("simple alert", async({page})=>{

    //await page.goto("https://testautomationpractice.blogspot.com/")

   // page.on('dialog',async dialog=>{

        //onsole.log(dialog.type())
        //console.log(dialog.message())
        //expect (dialog.message("I am an alert box!"))
        //await dialog.accept()

    //})

    //await page.click("//button[@id='alertBtn']")
//})
//test("confirm alert", async({page})=>{
       // await page.goto("https://testautomationpractice.blogspot.com/")

    //page.on('dialog',async dialog=>{
        //console.log(dialog.type())
        //await dialog.dismiss()
    //})

   //await page.click("//button[@id='confirmBtn']")
   //await expect(page.locator("//p[@id='demo']")).toHaveText("You pressed Cancel!")
   //await page.pause()


//})

test("prompt alert", async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
page.on('dialog',async dialog=>{
        console.log(dialog.type())
        await dialog.dismiss("lokii")
    })
    await page.locator("//button[@id='promptBtn']").click()
    await expect(page.locator("//p[@id='demo']")).toHaveText("User cancelled the prompt.")
    await page.pause()



})