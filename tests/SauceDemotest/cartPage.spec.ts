import {test, expect} from '@playwright/test'
import { Loginpage } from '../../pages/SauceDemopage/Loginpage';
import { Inventorypage } from '../../pages/SauceDemopage/inventrypage';
import { cartPage } from '../../pages/SauceDemopage/cartPage';
import { PRODUCTS } from '../../data/products';
import { USERS } from '../../data/users';

test.beforeEach(async ({page}) => {
    await page.goto("https://www.saucedemo.com/");
    const loginpage = new Loginpage(page)
    await loginpage.login(
        USERS.STANDARD.username,
        USERS.STANDARD.Password
    );
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');
 });   
test('AddProductToThaeCart',async({page})=>{
    const inventorypage = new Inventorypage(page);
    await inventorypage.addProductToCart(PRODUCTS.backpack);
    await inventorypage.addProductToCart(PRODUCTS.TShirt);
    await inventorypage.addProductToCart(PRODUCTS.RedTshirt);
    await inventorypage.addProductToCart(PRODUCTS.LabsOneside);
    await inventorypage.addProductToCart(PRODUCTS.Bikelight);
    await inventorypage.addProductToCart(PRODUCTS.FleeceJacket);
    await inventorypage.openCart();
    await expect (page).toHaveURL('https://www.saucedemo.com/cart.html');
    const cartpage = new cartPage(page);
    await cartpage.RemoveCart('sauce-labs-bike-light');
    await expect (page.locator('[data-test="sauce-labs-bike-light"]')).toHaveCount(0);
    await cartpage.continueShopping();
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');   
});

