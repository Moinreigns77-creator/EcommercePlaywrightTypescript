import { LoginPage } from "./LoginPage";
import { DashboardPage } from "./DashboardPage";
import { CartPage } from "./CartPage";
import { OrderHistoryPage } from "./OrderHistoryPage";
import { Page, Locator } from '@playwright/test';

export class POManager {
    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    cartPage: CartPage;
    orderHistoryPage: OrderHistoryPage;

    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.cartPage = new CartPage(page);
        this.orderHistoryPage = new OrderHistoryPage(page);
    }



    getLoginPage() {
        return this.loginPage
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getCartPage() {
        return this.cartPage;
    }
    getOrderHistoryPage() {
        return this.orderHistoryPage;
    }
}

module.exports = { POManager }