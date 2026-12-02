import {test, expect} from '@playwright/test';
import { Loginpage } from '../../pages/SauceDemopage/Loginpage';
import { Inventorypage } from '../../pages/SauceDemopage/inventrypage';
import { cartPage } from '../../pages/SauceDemopage/cartPage';
import {USERS} from '../../data/users';
import { PRODUCTS } from '../../data/products';

test('RemoveCart', async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    const loginpage = new Loginpage(page);
    await loginpage.login(
        USERS.STANDARD.username,
        USERS.STANDARD.Password
    );
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');
    const inventorypage = new Inventorypage(page);
    await inventorypage.addProductToCart(PRODUCTS.backpack);
    await inventorypage.addProductToCart(PRODUCTS.TShirt);
    await inventorypage.addProductToCart(PRODUCTS.RedTshirt);
    await inventorypage.addProductToCart(PRODUCTS.LabsOneside);
    await inventorypage.addProductToCart(PRODUCTS.Bikelight);
    await inventorypage.addProductToCart(PRODUCTS.FleeceJacket);
    await inventorypage.openCart();
    //await expect (page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(6);
    await expect (page).toHaveURL('https://www.saucedemo.com/cart.html');
    const cartpage = new cartPage(page);
    await cartpage.continueShopping();
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await inventorypage.removeProductFromCart(PRODUCTS.backpack);
    await inventorypage.removeProductFromCart(PRODUCTS.TShirt);
    await inventorypage.removeProductFromCart(PRODUCTS.RedTshirt);
    await inventorypage.removeProductFromCart(PRODUCTS.LabsOneside);
    //await inventorypage.removeProductFromCart(PRODUCTS.Bikelight);
    //await inventorypage.removeProductFromCart(PRODUCTS.FleeceJacket);
    await expect (page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');


});