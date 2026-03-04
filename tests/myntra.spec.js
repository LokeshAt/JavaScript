import {test,expect} from "@playwright/test"

test("task in myntra",async({page})=>{
    await page.goto("https://www.myntra.com/")
    await page.locator('//a[text()="Kids"]//parent::div[@class="desktop-navLink"]').hover()
    await page.locator('//a[text()="T-Shirts"]//parent::li[@data-reactid="344"]').click(); 
    await page.waitForTimeout(10000)   
    const count=await page.locator('//div[@class="product-sliderContainer"]').count() 
      
    console.log("count is"+ count) 
    

    const count1=await page.locator('//span[@class="product-discountedPrice"]').count()
    await page.waitForTimeout(5000)
    console.log(count1)
    //await page.waitForTimeout(5000)
    const price=await page.locator('//span[@class="product-discountedPrice"] | //div[@class="product-price" and not(.//span[@class="product-discountedPrice"])]',
        elements =>elements.map(e=>e.innerText.replace("Rs.",""))
        
    )
    console.log("allprice:",price)
    
    


    
})