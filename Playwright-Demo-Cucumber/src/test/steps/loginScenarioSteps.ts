import { Given, When, Then } from  "@cucumber/cucumber";
import {chromium, Page, Browser} from "@playwright/test";

let page: Page;
let browser: Browser;


Given ('Providing valid url of the app', async function(){
    browser = await chromium.launch({headless:false});
    page = await browser.newPage();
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