import { Given, When, Then, BeforeAll,Before,AfterAll } from  "@cucumber/cucumber";
import {chromium, Page, Browser} from "@playwright/test";

let page: Page
let context: any
let browser:Browser
let browserContext

Before(async ()=>{
     browser = await chromium.launch({headless:false});
     browserContext = await browser.newContext();
    page = await browser.newPage();

})

Given ('Providing valid url of the app', async function(){
   
    await page.goto("https://www.saucedemo.com/")
   
})

When ('Provide valid username as {string} and password as {string}', async function(username, password){  
    await page.locator("[name='user-name']").fill(username);
    await page.locator("[name='password']").fill(password);

   
})

Then ('Click on LoginButton of app', async function(){
     await page.locator("#login-button").click();
     await page.close()
    
})

AfterAll (async function (){
    await browser.close();
    console.log("it in after block")
})