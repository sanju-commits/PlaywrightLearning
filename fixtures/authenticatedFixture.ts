import {test as base, expect} from '@playwright/test';

import { Loginpage } from '../pages/SauceDemopage/Loginpage';

export const test = base.extend({
    page: async ({page}, use) => {
        await page.goto("https://www.saucedemo.com/");
        const loginpage = new Loginpage(page);
        await loginpage.login(
            'standard_user',
            'secret_sauce'      
        );
        await use(page);
    }
});

export {expect};