import { Page, Locator} from '@playwright/test'

export class CheckOutOverview{
    readonly itemname : Locator;
    readonly qty: Locator;
    readonly total: Locator;
    readonly cancel: Locator;
    readonly submit : Locator;

    constructor (private page: Page){
        this.itemname = page.locator('[data-test="inventory-item-name"]');
        this.qty = page.locator('[data-test="item-quantity"]')
        this.total = page.locator('[data-test="subtotal-label"]');
        this.cancel = page.getByRole('button', {name : 'cancel'});
        this.submit = page.getByRole('button',{name:'finish'});
    }

    async ItemNameList (){
        return await this.itemname.allTextContents();
    }
    async ItemNameCount (){
       return await this.qty.count();
    }
    async TotalSummary (){
        return await this.total.textContent();
    }
    async cancelOrder() {
        await this.cancel.click();
    }
    async submitOrder(){
        await this.submit.click();
    }
    async PaymentInfo (){
        return await this.page.locator('[data-test="payment-info-value"]').innerText();
    }
    async ShippingInfo (){
        return await this.page.locator('[data-test="shipping-info-value"]').innerText();
    }
    async ItemPriceList (){

        const priceList = await this.page.locator('[data-test="inventory-item-price"]').allTextContents();
        return priceList.map(price => Number(price.replace('$','')));
    }
    async TaxPrice (){
        const taxPrice = await this.page.locator('[data-test="tax-label"]').innerText();
        return Number(taxPrice.replace('Tax: $',''));
    }
    async TotalPrice (){
        const totalPrice = await this.page.locator('[data-test="total-label"]').innerText();
        return Number(totalPrice.replace('Total: $',''));
    };
}