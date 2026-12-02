import {test, expect} from '@playwright/test'
import { Loginpage } from '../../pages/SauceDemopage/Loginpage';
import { Inventorypage } from '../../pages/SauceDemopage/inventrypage';

test('Addtocart', async ({page}) => {
    await page.goto("https://www.saucedemo.com/");
    const loginpage = new Loginpage(page)
    await loginpage.login(
        'standard_user',
        'secret_sauce'
    );
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');

    const inventorypage = new Inventorypage(page);
    await inventorypage.addProductToCart('sauce-labs-backpack');
    await inventorypage.addProductToCart('sauce-labs-bolt-t-shirt');
    await inventorypage.openCart();

    await expect (page).toHaveTitle('Swag Labs');

});