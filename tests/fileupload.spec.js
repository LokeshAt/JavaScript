import {test,expect} from '@playwright/test'
test("upload a single file", async({page})=>{
    await page.goto("")
    await page.locator('#singleFileInput').setInputFiles('C:/Users/My PC/Pictures/Saved Pictures/Picsart_25-05-07_10-19-02-458.png')
    await page.waitForTimeout(5000)
})
test.only('upload multiple files', async({page})=>{
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
    await page.locator('#filesToUpload').setInputFiles
    (['C:/Users/My PC/Pictures/Saved Pictures/Picsart_25-05-07_10-19-02-458.png',
        'C:/Users/My PC/Pictures/Saved Pictures/green tick.png'])
        //await page.pause()
        
        
        //assertion files are uploaded or not
        expect (page.locator('#fileList li:nth-child(1)')).toHaveText('Picsart_25-05-07_10-19-02-458.png')
        expect (page.locator('#fileList li:nth-child(2)')).toHaveText('green tick.png')
        await page.waitForTimeout(7000)

        //remove uploaded files
            await page.locator('#filesToUpload').setInputFiles([])
            await page.pause()




        

})