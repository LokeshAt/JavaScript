import {test,expect} from '@playwright/test'

test("drop down", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const cnt=await page.locator("//select[@id='country']/option").count()
    console.log(cnt)

    const text=await page.locator("//select[@id='country']").textContent()
    console.log(text)
    await page.locator("//select[@id='country']").selectOption('France')
    await page.locator("//select[@id='country']").selectOption({value:'7'})
    await page.locator("//select[@id='country']").selectOption({index:5})

    await page.pause()
})

//test("multi select", async({page})=>{
    //await page.goto("https://testautomationpractice.blogspot.com/")
    //await page.locator("//select[@id='colors']").selectOption(["Red","Green","Yellow"])
   // await page.pause()
//})

//test("multiple-suggestion",async({page})=>{
    
//})
