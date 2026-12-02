import {Page, expect, Locator} from '@playwright/test';
       

export class cartPage{
     readonly checkout : Locator;

    constructor(private page : Page){
        this.checkout = page.getByRole('button', {name : "checkout"});

    }

    async RemoveCart (productName : string){
         //await this.page.pause();
        await this.page.locator(`[data-test="remove-${productName}"]`).click();

    }

    async CartBatchCount (count : number){
        const badge = this.page.locator('[data-test="shopping-cart-badge"]');
        if(count==0){
            await expect(badge).not.toBeVisible();
        } else {
            await expect(badge).toHaveText(count.toString());
        }
    }

    async continueShopping(){
        await this.page.getByRole('button', {name : "Continue Shopping"}).click();
    }
    
    async checkoutPage (){
        await this.checkout.click();
    }
}