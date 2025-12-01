import { Given, When, Then } from  "@cucumber/cucumber";
import {chromium, Page, Browser} from "@playwright/test";
import LoginPage from "C://Users//Jyoti//AutomationProject//ts_project//Playwright-Demo-Cucumber//utils//LoginPage"

let page: Page;
let browser: Browser;


Given ('Providing valid url', async function(){
    browser = await chromium.launch({headless:false});
    page = await browser.newPage();
    // const loginPage = new LoginPage(page);
    await page.goto("https://www.saucedemo.com/")
   
})

When ('Provide valid username and password', async function(){  
    await page.locator("[name='user-name']").fill("standard_user");
    await page.locator("[name='password']").fill("secret_sauce");
   
})

Then ('Click on LoginButton', async function(){
     await page.locator("#login-button").click();
     await page.close()
    
})