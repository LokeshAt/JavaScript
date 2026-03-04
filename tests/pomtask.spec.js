import {test,expect} from '@playwright/test'
import Swag from './js/swag'

test('pom task',async({page})=>{
    await page.goto('https://www.saucedemo.com/v1/')
    const log=new Swag (page)
    log.login('standard_user','secret_sauce')
    
    await log.addtocart()
    await page.pause()
     

})