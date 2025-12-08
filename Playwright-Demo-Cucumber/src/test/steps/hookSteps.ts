import{Given, When, Then , AfterAll, setDefaultTimeout, BeforeStep, AfterStep} from '@cucumber/cucumber';
import {chromium, Page, Browser} from "@playwright/test";

BeforeStep(()=>{
      console.log("Before Step")
})

AfterStep(()=>{
      console.log("After Step")
})

Given('given hook check', async function() {
   console.log('Executing "Given hook check" step')
   return 'pending';
})

When('When hook check', async function() {
   console.log("When")
   return 'pending';
})

Then('Then hook check', async function() {
   console.log("Then")
   return 'pending';
})

// AfterAll (async function (){
//     await browser.close();
//     console.log("it in after block")
// })