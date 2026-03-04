import {test,expect} from '@playwright/test'
import { beforeEach } from 'node:test'

test.beforeAll("try to login all the user", async()=>{
    console.log("test has been started")
})

test.beforeEach("navigate to the page",async({page})=>{
    await page.viewportSize({width: 75, height: 164})
    await page.goto("https://www.saucedemo.com/v1/")
})

test("login 1", async({page})=>{
    await page.locator("//input[@id='user-name']").fill("standard_user")

})
test("login 2", async({page})=>{
    await page.locator("//input[@id='user-name']").fill("problem_user")
    
})

test("login 3", async({page})=>{
    await page.locator("//input[@id='user-name']").fill("performance_glitch_user")
    
})
test.afterEach("login & logout",async({page})=>{
    await page.locator("//input[@id='password']").fill("secret_sauce")
    await page.click("//input[@id='login-button']")
})

test.afterAll("test has been completed",async()=>{
    console.log("test completed")
})
