import { test, expect } from "@playwright/test";
import { POManager } from "../Pages/POManager";
const loginData = require("../Json/loginData.json");

const dataSet = require("../Json/placeorderTestData.json");
import {customTest} from "../Json/test-base";

test.describe.configure({mode:'parallel'})

test("Login into ecom app", async ({ page }) => {
    const productName = "iphone 13 pro"
    const poManager = new POManager(page);
    const login = poManager.getLoginPage();
    await login.goToPage("https://rahulshettyacademy.com/client/#/auth/login");
    await login.validLogin(loginData.username, loginData.password);

    await expect(page).toHaveURL(/dashboard/);

    const dashboard = poManager.getDashboardPage();
    await dashboard.getAllProductTitle();
    await dashboard.searchProductAddCart(productName);
    await dashboard.navigateToCartPage();

    const cart = poManager.getCartPage();
    await cart.checkout("1122112211", "03", "25", "236", "Moin", "rahulshettyacademy", loginData.username, "Cuba");
    const orderId = await cart.getOrderId();
    console.log(orderId);

    await cart.navigateToOrdersPage();
    const orderHistoryPage = poManager.getOrderHistoryPage();

    await orderHistoryPage.searchOrder(orderId);
    await orderHistoryPage.verifyOrder(orderId);




})

for (let data of dataSet) {
    test(`Login into app with ${data.username} credentials`, async ({ page }) => {
       
        const poManager = new POManager(page);
        const login = poManager.getLoginPage();
        await login.goToPage("https://rahulshettyacademy.com/client/#/auth/login");
        await login.validLogin(data.username, data.password);

        await expect(page).toHaveURL(/dashboard/);

        const dashboard = poManager.getDashboardPage();
        await dashboard.getAllProductTitle();
        await dashboard.searchProductAddCart(data.productName);
        await dashboard.navigateToCartPage();

        const cart = poManager.getCartPage();
        await cart.checkout("1122112211", "03", "25", "236", "Moin", "rahulshettyacademy", data.username, "Cuba");
        const orderId = await cart.getOrderId();
        console.log(orderId);

        await cart.navigateToOrdersPage();
        const orderHistoryPage = poManager.getOrderHistoryPage();

        await orderHistoryPage.searchOrder(orderId);
        await orderHistoryPage.verifyOrder(orderId);


    })
}


customTest("Parameterized test",async({page,testDataForOrder,testDataForOrder2})=>{

const productName = testDataForOrder.productName;
    const poManager = new POManager(page);
    const login = poManager.getLoginPage();
    await login.goToPage("https://rahulshettyacademy.com/client/#/auth/login");
    await login.validLogin(testDataForOrder.username, testDataForOrder.password);

    await expect(page).toHaveURL(/dashboard/);

    const dashboard = poManager.getDashboardPage();
    await dashboard.getAllProductTitle();
    await dashboard.searchProductAddCart(productName);
    await dashboard.navigateToCartPage();


})



