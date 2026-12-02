import { PRODUCTS } from '../../data/products';
import {check} from '../../data/Usercheckout';
import { test,expect} from '../../fixtures/sauceFixture';
import {} from '../../fixtures/authenticatedFixture';


test ('sort Products', async({page, loginpage, inventorypage, cartpage, checkout, checkoutoverview}) =>{
    await page.goto("https://www.saucedemo.com/");
    await loginpage.login(
        'standard_user',
        'secret_sauce'
    );
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await inventorypage.sort('Price (low to high)');

    await inventorypage.addProductToCart(PRODUCTS.backpack);
    await inventorypage.addProductToCart(PRODUCTS.LabsOneside);
    await inventorypage.addProductToCart(PRODUCTS.Bikelight);
    await inventorypage.openCart();
    await expect (page).toHaveURL('https://www.saucedemo.com/cart.html');
    await cartpage.CartBatchCount(3);
    await cartpage.checkoutPage();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await checkout.checkoutInfo(
        check.Details.firstname,
        check.Details.lastname,
        check.Details.Code
    );
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    const productName = await checkoutoverview.ItemNameList();
    const productCount = await checkoutoverview.ItemNameCount();
    const productTotal = await checkoutoverview.TotalSummary();
    console.log(productName);
    console.log(productCount);
    console.log(productTotal);
    await checkoutoverview.submitOrder();
    await expect (page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});