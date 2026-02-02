import { expect, Locator, Page } from "@playwright/test";

export class CartPage {

    page: Page;
    checkoutBtn: Locator;
    creditCardField: Locator;
    expMonth: Locator;
    expDate: Locator;
    cvv: Locator;
    nameOnCard: Locator;
    couponCode: Locator;
    submitCoupon: Locator;
    shippingEmail: Locator;
    country: Locator;
    countryBtns: Locator;
    placeOrder: Locator;
    orderSucessMsg: Locator;
    orderId: Locator;
    orderHistoryPage: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.checkoutBtn = page.locator("text= Checkout");
        this.creditCardField = page.locator("//div[@class='title' and normalize-space()='Credit Card Number']/following-sibling::input");
        // this.creditCardField = page.locator("//div[@class='row']//div[contains(text(),'Credit')]/following-sibling::input");
        this.expMonth = page.locator(".ddl.input").nth(0);
        this.expDate = page.locator(".ddl.input").nth(1);
        this.cvv = page.locator("//div[@class='title' and normalize-space()='CVV Code ?']/following-sibling::input");
        this.nameOnCard = page.locator("//div[@class='title' and normalize-space()='Name on Card']/following-sibling::input");
        this.couponCode = page.locator("//div[@class='title' and normalize-space()='Apply Coupon']/following-sibling::input");
        this.submitCoupon = page.locator("button:has-text('Apply Coupon')");
        this.shippingEmail = page.locator(".user__name label");
        this.country = page.getByPlaceholder("Select Country");
        this.countryBtns = page.locator("section.ng-star-inserted");
        this.placeOrder = page.locator(".action__submit");
        this.orderSucessMsg = page.locator("//h1[normalize-space()='Thankyou for the order.']");
        this.orderId = page.locator("tr.ng-star-inserted td label")

        this.orderHistoryPage = page.locator("//label[normalize-space()='Orders History Page']");
    }



    async checkout(creditCardNumber: string, expMonth: string, expDate: string, cvvNumber: string, nameOnCard: string, couponCode: string, email: string, country: string) {
        await this.checkoutBtn.click();
        await this.creditCardField.fill(creditCardNumber);
        await this.expMonth.selectOption({ label: expMonth });
        await this.expDate.selectOption({ label: expDate });
        await this.cvv.fill(cvvNumber);
        await this.nameOnCard.fill(nameOnCard);
        await this.couponCode.fill(couponCode);
        await this.submitCoupon.click();
        await expect(this.page.getByText('* Coupon Applied')).toBeVisible();
        const shippingEmail = await this.shippingEmail.textContent();
        await expect(shippingEmail === email).toBeTruthy();
        await this.country.pressSequentially(country);
        await this.countryBtns.first().waitFor();

        const count = await this.countryBtns.locator("button").count();
        console.log(count);


        for (let i = 0; i < count; i++) {
            let countryTitle: any;
            countryTitle = await this.countryBtns.locator("button").nth(i).textContent();
            console.log(countryTitle);

            if (countryTitle.trim() === country.trim()) {
                await this.countryBtns.locator("button").nth(i).click();
                console.log("clicked");

                break;
            }
        }

        await this.placeOrder.click();
        await expect(this.orderSucessMsg).toBeVisible();

    }

    async getOrderId() {
        const orderId = await this.orderId.textContent();
        return orderId;
    }

    async navigateToOrdersPage() {
        await this.orderHistoryPage.click();
    }
}

module.exports = { CartPage }