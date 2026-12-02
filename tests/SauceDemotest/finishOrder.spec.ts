import {test, expect} from '@playwright/test'
import { Loginpage } from '../../pages/SauceDemopage/Loginpage'
import { Inventorypage } from '../../pages/SauceDemopage/inventrypage'
import { cartPage } from '../../pages/SauceDemopage/cartPage'
import { USERS } from '../../data/users'
import { PRODUCTS } from '../../data/products'
import { CheckOut } from '../../pages/SauceDemopage/checkout'
import { check } from '../../data/Usercheckout'
import { CheckOutOverview } from '../../pages/SauceDemopage/CheckoutOverview'


test.beforeEach( async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    const loginpage = new Loginpage(page);
    await loginpage.login(
        USERS.STANDARD.username,
        USERS.STANDARD.Password
    );
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html')

});
test ('Checkout cart added product', async({page})=>{
    const inventrypage = new Inventorypage(page);
    await inventrypage.addProductToCart(PRODUCTS.Bikelight);
    await inventrypage.addProductToCart(PRODUCTS.FleeceJacket);
    await inventrypage.addProductToCart(PRODUCTS.LabsOneside);
    await inventrypage.addProductToCart(PRODUCTS.RedTshirt);
    await inventrypage.addProductToCart(PRODUCTS.TShirt);
    await inventrypage.addProductToCart(PRODUCTS.backpack);
    await inventrypage.openCart();
    await expect (page).toHaveURL('https://www.saucedemo.com/cart.html');
    const cart = new cartPage(page);
    await cart.checkoutPage();
    const ChecKout = new CheckOut(page);
    await ChecKout.checkoutInfo(
        check.Details.firstname,
        check.Details.lastname,
        check.Details.Code
    );
    await expect (page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    const final = new CheckOutOverview(page);
    const productName = await final.ItemNameList();
    const productCount = await final.ItemNameCount();
    const productTotal = await final.TotalSummary();

    console.log(productName);
    console.log(productCount);
    console.log(productTotal);
    await final.submitOrder();
    
    await expect (page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});