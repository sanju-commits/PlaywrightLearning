import {test, expect} from '@playwright/test';
import { Loginpage } from '../../pages/SauceDemopage/Loginpage';
import { Inventorypage } from '../../pages/SauceDemopage/inventrypage';
import { cartPage } from '../../pages/SauceDemopage/cartPage';
import { CheckOut } from '../../pages/SauceDemopage/checkout';
import { CheckOutOverview } from '../../pages/SauceDemopage/CheckoutOverview';
import { USERS } from '../../data/users';
import { PRODUCTS } from '../../data/products';
import { check } from '../../data/Usercheckout';
import {SORT} from '../../data/sort';

test ('priceTest', async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    const loginpage = new Loginpage(page);
    await loginpage.login(
        USERS.STANDARD.username,
        USERS.STANDARD.Password
    );
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');
    const inventrypage = new Inventorypage(page);
    await inventrypage.addProductToCart(PRODUCTS.Bikelight);
    await inventrypage.addProductToCart(PRODUCTS.FleeceJacket);
    await inventrypage.addProductToCart(PRODUCTS.LabsOneside);
    await inventrypage.addProductToCart(PRODUCTS.RedTshirt);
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
    const info = await final.ItemPriceList();
    console.log(info);
    const price = await final.TotalPrice();
    console.log(price);
    const tax = await final.TaxPrice();
    console.log(tax);
    const payment = await final.PaymentInfo();
    console.log(payment);
    const shipping = await final.ShippingInfo();
    console.log(shipping);
    await final.submitOrder();
    await expect (page.locator('[data-test="complete-header"]')).toBeVisible();
});
