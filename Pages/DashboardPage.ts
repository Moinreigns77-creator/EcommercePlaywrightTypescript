import { expect, Locator, Page } from "@playwright/test";

export class DashboardPage {
    page: Page;
    titles:Locator;
    products:Locator;
    cartPage:Locator
    constructor(page:Page) {
        this.page = page;
        this.titles = this.page.locator(".card-body b");
        this.products = this.page.locator(".card-body");
        this.cartPage = this.page.locator("[routerlink='/dashboard/cart']");
    }


    async getAllProductTitle() {
        await this.titles.first().waitFor();
        const allTitles = await this.titles.allTextContents();
        console.log(allTitles);

    }

    async searchProductAddCart(productName:string) {
        await this.products.first().waitFor();

        const count = await this.products.count();

        for (let i = 0; i < count; i++) {

            const prodName = await this.products.nth(i).locator("b").textContent();
            console.log(prodName);

            if (prodName === productName) {
                this.products.nth(i).locator("text= Add To Cart").click();
                await expect(this.page.locator("#toast-container")).toBeVisible();
                break;
            }

        }

    }

    async navigateToCartPage() {
        await this.cartPage.click();
        await expect(this.page).toHaveURL(/cart/);
    }
}

module.exports = { DashboardPage }