import { Given, When, Then,Before,After } from  "@cucumber/cucumber";
import {chromium, Page, Browser} from "@playwright/test";
import LoginPage from "../../../utils/LoginPage"



let page: Page
let loginpage: LoginPage
let context: any
let browser:Browser
 
Before(async function () {
    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();
    // loginpage = new LoginPage(page);
   
    // await loginpage.Goto();
    console.log("Before method")
})
 


Given ('Providing valid url', async function(){
    // browser = await chromium.launch({headless:false});
    // page = await browser.newPage();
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


After (async function (){
    await browser.close();
    console.log("it in after block")
})