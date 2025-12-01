import { type Locator, type Page } from "@playwright/test";
 
export default class LoginPage{
 
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly LogInbtn: Locator;
    readonly loginIn: Locator;
   
    constructor(page: Page){
 
        this.page = page
        this.loginIn = page.locator("[name='user-name']");
        this.username = page.locator("[name='password']");
        this.password = page.locator('#loginpassword');
        this.LogInbtn = page.getByRole("button",{name:'Log in'});
    }
 
    async Goto(){
        await this.page.goto('https://www.saucedemo.com/');
    }
}