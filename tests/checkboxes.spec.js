import {test,expect} from '@playwright/test'

test('check and uncheck',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const checkbox=["//input[@id='monday' and @type='checkbox']",
                    "//input[@id='sunday' and @type='checkbox']",
                    "//input[@id='friday' and @type='checkbox']"]
// select multiple checkbox
    for(const locator of checkbox){
        await page.locator(locator).check()
    }  
    await page.waitForTimeout(10000)
     //uncheck single checkbox
    const sunday=checkbox[1]
    await page.locator(sunday).uncheck()

    //uncheck the selected checkboxes
    //for(const locator of checkbox){
       // if(await page.locator(locator).isChecked()){
          //  await page.locator(locator).uncheck()
   // }
//}                     



    



    
})