const { test, expect } = require("@playwright/test")

const { POManager } = require("../Pages/POManager");

const dataSet = require("../Json/placeorderTestData.json");

// test.describe("Data Driven Test for Login to App using multiple accounts", () => {
    for (let data of dataSet) {
        test.describe(`Login to App using ${data.username}`, () => {
            test("Login to App", async ({ page }) => {
                const poManager = new POManager(page);
                const login = poManager.getLoginPage();
                await login.goToPage("https://rahulshettyacademy.com/client/#/auth/login")
                await login.validLogin(data.username, data.password);
                const dashboard = poManager.getDashboardPage();
                const allTitles = await dashboard.getAllProductTitle();
                console.log(allTitles);
                await dashboard.searchProductAddCart(data.productName);
                await dashboard.navigateToCartPage();

                const cart = poManager.getCartPage();
                await cart.checkout("63222123980", "09", "25", "322", "Mohd Moin", "rahulshettyacademy", data.username, "Pakistan");
                const orderId = await cart.getOrderId();
                await cart.navigateToOrdersPage();

               const orderHistoryPage= poManager.getOrderHistoryPage();
                await orderHistoryPage.searchOrder(orderId);
                await orderHistoryPage.verifyOrder(orderId);


            })
        })

    }
// })