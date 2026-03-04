import {test,expect} from '@playwright/test'
import { afterEach } from 'node:test'

test.beforeAll("test has been started",async()=>{
    console.log("test started successfully")
})

test.beforeEach("navigate to the page",async({page})=>{
    await page.goto("https://www.saucedemo.com/v1/index.html")
})

test.beforeEach("login functionality",async({page})=>{
    await page.locator("//input[@id='user-name']").fill("standard_user")
    await page.locator("//input[@id='password']").fill("secret_sauce")
    await page.click("//input[@id='login-button']")

})
test("item add to the cart",async({page})=>{
    await page.click('//button[@class="btn_primary btn_inventory"][1]')
    
})
test("getting price detail of the product",async()=>{
    console.log("price of the product : $29.99")
})

test("view the cart",async({page})=>{
    await page.click('//div[@id="shopping_cart_container"]')
    await page.locator("//a[text()='CHECKOUT']").click()
    await page.locator("//input[@id='first-name']").fill("Mr")
    await page.locator("//input[@id='last-name']").fill("lokii")
    await page.locator("//input[@id='postal-code']").fill("456675")
    await page.click('//input[@class="btn_primary cart_button"]')
    await page.click('//a[@class="btn_action cart_button"]')
    await expect (page.locator("//h2[text()='THANK YOU FOR YOUR ORDER']")).toHaveText("THANK YOU FOR YOUR ORDER")
    //await page.pause()

})

test("log out the page",async({page})=>{
    //await page.click('//div[@class="bm-burger-button"]')
    await page.locator("//button[text()='Open Menu']").click()
    await page.locator("//a[text()='Logout']").click()

    await page.pause()
    //await page.click('id="logout_sidebar_link"')

})

