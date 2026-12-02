import {Page, Locator} from '@playwright/test'

export class CheckOut{
    
    readonly FirstName: Locator;
    readonly LastName : Locator;
    readonly postalCode: Locator;
    readonly continue : Locator;
    readonly cancel: Locator;

    constructor (private page : Page){
        this.FirstName= page.getByPlaceholder('First Name');
        this.LastName = page.getByPlaceholder('Last Name');
        this.postalCode = page.getByPlaceholder('Zip/Postal Code');
        this.continue = page.getByRole('button', {name:'Continue'});
        this.cancel = page.getByRole('button', {name : "cancel"});
    }

    async checkoutInfo (firstname : string, lastname : string, code : number){ 
        await this.FirstName.fill(firstname);
        await this.LastName.fill(lastname);
        await this.postalCode.fill('code');
        await this.continue.click();
    }
    async cancelPage (){
        await this.cancel.click();
    }
    async continueOrder(){
        await this.continue.click();
    }
}

