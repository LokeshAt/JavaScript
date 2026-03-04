import {test,expect} from '@playwright/test'

//test("simple alert", async({page})=>{

    //await page.goto("https://demo.automationtesting.in/Alerts.html")
    //await page.click("//a[text()='Alert with OK ']")

    //page.on("dialog", async dialog=>{
        //console.log(dialog.type())
        //console.log(dialog.message())
       // await dialog.accept()
    //})

    //await page.click("//button[@class='btn btn-danger']")
    //await page.pause()


//})
//test("confirm alert", async({page})=>{
    //await page.goto("https://demo.automationtesting.in/Alerts.html")
    //await page.click("//a[text()='Alert with OK & Cancel ']")
   // page.on("dialog", async dialog=>{
        //console.log(dialog.message())
        
        //await dialog.dismiss()
   // })
   // await page.click("//button[@class='btn btn-primary']")
    //await expect(page.locator("//p[@id='demo']")).toHaveText("You Pressed Cancel")

   // await page.pause()


//})
test("prompt alert", async({page})=>{
    await page.goto("https://demo.automationtesting.in/Alerts.html")
    await page.click("//a[text()='Alert with Textbox ']")
    page.on("dialog", async dialog=>{
        console.log(dialog.type())
        dialog.accept("lokii")
        
    })
    await page.click("//button[@class='btn btn-info']")
    await expect(page.locator("//p[@id='demo1']")).toHaveText("Hello lokii How are you today")
    await page.pause()

})

