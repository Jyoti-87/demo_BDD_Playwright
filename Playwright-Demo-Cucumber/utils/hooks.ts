import{BeforeAll, AfterAll,After, setDefaultTimeout, BeforeStep, AfterStep} from '@cucumber/cucumber';
import {Page,chromium, Browser, BrowserContext} from '@playwright/test';
import { pageFixtures } from './pageFixtures';

let page: Page
let browser: Browser
let browserContext: BrowserContext

BeforeAll(async ()=>{
    browser = await chromium.launch({headless:false});
    browserContext = await browser.newContext();
    page = await browserContext.newPage();
    pageFixtures.page = await page;

})

AfterAll(async ()=>{
    await pageFixtures.page.close();
})

// To take the screen shot of each Scenarios
After(async function ({pickle}){
 const image = await  pageFixtures.page.screenshot({path: `./test-results/screenhot/${pickle.name}.png`, type:'png'})
 await this.attach(image, "image/png")
})