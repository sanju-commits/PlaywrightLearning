import {test , expect} from '@playwright/test'
import { Loginpage } from '../../pages/SauceDemopage/Loginpage';
import { Inventorypage } from '../../pages/SauceDemopage/inventrypage';
import { USERS } from '../../data/users';
import { SORT } from '../../data/sort';

test.beforeEach( async ({page}) => {
    await page.goto("https://www.saucedemo.com/");
    const loginpage = new Loginpage(page)
    await loginpage.login(
        USERS.STANDARD.username,
        USERS.STANDARD.Password
    );
    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');

});

test('User can sort products by price high to low', async ({page}) => {   
    const inventorypage = new Inventorypage(page);
    await inventorypage.sort(SORT.High_To_Low);
    const inventoryList = await expect(page.locator('.inventory_item_name'));
});

test('User can sort products by price low to high', async ({page}) => {   
    const inventorypage = new Inventorypage(page);
    await inventorypage.sort(SORT.Low_To_High);
    const inventoryList = await expect(page.locator('.inventory_item_name'));
    
});

test('User can sort products by z to a', async ({page}) => {
    
    const inventorypage = new Inventorypage(page);
    await inventorypage.sort(SORT.Z_To_A);
    const inventoryList = await expect(page.locator('.inventory_item_name'));
    
});