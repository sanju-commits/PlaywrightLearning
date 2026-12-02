import {test as base, expect} from '@playwright/test';

import { Loginpage } from '../pages/SauceDemopage/Loginpage';
import { Inventorypage } from '../pages/SauceDemopage/inventrypage';
import { cartPage } from '../pages/SauceDemopage/cartPage';
import {CheckOut} from '../pages/SauceDemopage/checkout';
import {CheckOutOverview} from '../pages/SauceDemopage/CheckoutOverview';
import {USERS} from '../data/users';
import {PRODUCTS} from '../data/products';
import {SORT} from '../data/sort';

type sauceFixtures ={
    loginpage: Loginpage;
    inventorypage: Inventorypage;
    cartpage: cartPage;
    checkout: CheckOut;
    checkoutoverview: CheckOutOverview;
};

export const test = base.extend<sauceFixtures>({
    loginpage: async ({page}, use) => {
        const loginpage = new Loginpage(page);
        await use(loginpage);
    },
    inventorypage: async ({page}, use) => {
        const inventorypage = new Inventorypage(page);
        await use(inventorypage);
    },
    cartpage:  async ({page}, use) => {
        const cartpage = new cartPage(page);
        await use(cartpage);
    },
    checkout: async ({page}, use) => {
        const checkout = new CheckOut(page);
        await use(checkout);
    },
    checkoutoverview:  async ({page}, use) => {
        const checkoutoverview = new CheckOutOverview(page);
        await use(checkoutoverview);
    }
});

export{expect};