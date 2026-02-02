import { expect, Locator, Page } from "@playwright/test";

export class OrderHistoryPage {
    page: Page;
    orderIds: Locator;
    viewBtns: Locator;
    orderIdInViewPage: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.orderIds = this.page.locator("tbody tr th");
        this.viewBtns = this.page.locator("tbody tr td button");
        this.orderIdInViewPage = this.page.locator("//small[normalize-space()='Order Id']/following-sibling::div")

    }

    async searchOrder(orderId: any) {
        await this.orderIds.first().waitFor();
        const count = await this.orderIds.count();
        for (let i = 0; i < count; i++) {
            const id = await this.orderIds.nth(i).textContent();
            console.log(id);

            if (orderId.includes(id)) {
                await this.viewBtns.nth(i).click();
                console.log("View Clicked");

                break;
            }
        }

    }

    async verifyOrder(orderId: any) {
        let id: any;
        id = await this.orderIdInViewPage.textContent();
        await expect(orderId.includes(id.trim())).toBeTruthy();

    }
}

module.exports = { OrderHistoryPage }