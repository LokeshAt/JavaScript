import {test,expext} from "@playwright/test"
test("using drop down methods", async({page})=>{

    //await page.goto("https://letcode.in/dropdowns")
   // await page.locator("//select[@id='fruits']").selectOption("Orange")
    //await page.pause()
})

//test("select multiple dropdown", async({page})=>{

        //await page.goto("https://letcode.in/dropdowns")
        //await page.locator("//select[@id='superheros']").selectOption(["Robin","Ghost Rider","Thor"])
        //const cont=await page.locator("//select[@id='superheros']/option").count()
        //console.log("superheroes count is :",cont)
        //await page.pause()



//})
//test ("print a selected value in dropdown", async({page})=>{
    //await page.goto("https://letcode.in/dropdowns")
    //const country=await page.locator("//select[@id='country']").selectOption("India")
    //console.log(country)
    //await page.pause()
//})

test ("print all programming language in drop down", async({page})=>{

    await page.goto("https://letcode.in/dropdowns")
    const langu=await page.locator("//select[@id='lang']").textContent()
    console.log(langu)

})



