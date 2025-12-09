import {test as base} from 'playwright-bdd'
import { EcomLoginPage } from "../pages/ecomLoginPage.js";
import { EcomChangeNamePage } from '../pages/ecomChangeNamePage.js';

export const test = base.extend({
    ecomLoginPage: async({page}, use) => {
        const loginPage = new EcomLoginPage(page);
        await use(loginPage);
    },
    ecomChangeNamePage: async({page}, use) => {
        const changeNamePage = new EcomChangeNamePage(page);
        await use(changeNamePage);
    },
});


export {expect} from '@playwright/test'

