import { Given, When, Then, BeforeAll,Before,AfterAll } from  "@cucumber/cucumber";
import { pageFixtures } from "../../../utils/pageFixtures";


// Replaces all the page with pageFixtures as it hold Page 
Given ('Providing valid url of the app', async function(){
   
    await pageFixtures.page.goto("https://www.saucedemo.com/")
    console.log("Given")
   
})

When ('Provide valid username as {string} and password as {string}', async function(username, password){  
    await pageFixtures.page.locator("[name='user-name']").fill(username);
    await pageFixtures.page.locator("[name='password']").fill(password);

   
})

Then ('Click on LoginButton of app', async function(){
     await pageFixtures.page.locator("#login-button").click();
    //  await page.close()
    
})

