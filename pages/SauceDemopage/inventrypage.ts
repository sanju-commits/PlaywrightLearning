import { Page, Locator,expect } from "@playwright/test";

export class Inventorypage{
    readonly cartlink: Locator;
    readonly menubutton : Locator;
    readonly sortdropdown : Locator;


    constructor ( private page : Page){
        this.cartlink = page.locator('[data-test="shopping-cart-link"]');
        this.menubutton = page.getByRole("button",{ name : "Open Menu"});
        this.sortdropdown = page.locator('.product_sort_container');
    }

    async addProductToCart (ProductName : string) {
        await this.page.locator(`[data-test="add-to-cart-${ProductName}"]`).click();
    }
    async removeProductFromCart (ProductName : string) {
        await this.page.locator(`[data-test="remove-${ProductName}"]`).click();
    }

    async openMenu (){
        await this.menubutton.click();
    }

    async selectmenu (Menuname : string) {
        await this.page.getByRole("button",{name: Menuname}).click();
    }

    async sort(value : string){
        await this.sortdropdown.selectOption(value);
    }
    async openCart (){
        await this.cartlink.click();
    }
   
}