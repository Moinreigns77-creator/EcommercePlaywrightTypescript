import { Page, Locator } from '@playwright/test'
export class LoginPage {
    page: Page;
    username: Locator;
    password: Locator;
    loginBtn: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.username = this.page.getByPlaceholder('email@example.com');
        this.password = this.page.locator("#userPassword");
        this.loginBtn = this.page.locator("input[name='login']");
    }


    async goToPage(url:string) {
        await this.page.goto(url);
    }

    async validLogin(username:string, password:string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
        await this.page.waitForLoadState("networkidle");
    }
}

module.exports = { LoginPage }