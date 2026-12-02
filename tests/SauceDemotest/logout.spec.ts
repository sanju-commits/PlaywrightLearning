import {test,expect} from '@playwright/test'
import { Loginpage } from '../../pages/SauceDemopage/Loginpage'
import { Inventorypage } from '../../pages/SauceDemopage/inventrypage'

test('logout saucedemo', async({page})=>{
    const loginpage = new Loginpage(page);
    await page.goto('https://www.saucedemo.com/');
    await loginpage.login('standard_user','secret_sauce');
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');

    const inventorypage = new Inventorypage (page);
    await inventorypage.openMenu();
    await inventorypage.selectmenu('Logout');
    await expect (page.getByPlaceholder('Username')).toBeVisible();
});