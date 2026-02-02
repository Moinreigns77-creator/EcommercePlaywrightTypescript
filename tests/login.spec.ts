import {test,expect,type Page} from '@playwright/test'

test('Login', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill('moin1@gmail.com');
    await page.locator("#userPassword").fill("Moin@123");
    await page.locator("#login").click();
    await expect(page).toHaveURL(/dashboard/);
})