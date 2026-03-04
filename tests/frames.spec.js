import {test,expect} from '@playwright/test'
test("frames methods", async({page})=>{
   await page.goto("https://ui.vision/demo/webtest/frames/")

   //const frame=await page.frames()
   //console.log("frame count:", frame.length)

   //for(let URL of frame){
    //console.log("URL :", URL.url())
   //}
   //frame (name|url)
   //framelocator (locator)
   //const frame=await page.frame("iframe-name")
   //const frame=await page.frame({name: "iframe-name"})
   //const frame=await page.frame({url:"URL"})
   //const frame=await page.framelocator("locator")


   const frame=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"})
   await frame.locator("//input[@name='mytext1']").fill("lokii")
   await page.pause()

})
test.only('child frame', async({page})=>{
   await page.goto("https://ui.vision/demo/webtest/frames/")
   const frame=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"})
   await frame.locator("//input[@name='mytext3']").fill('lokii')
   let child= await frame.childFrames()
   await child[0].locator("(//div[@class='AB7Lab Id5V1'])[1]").check()
   await page.pause()
})

