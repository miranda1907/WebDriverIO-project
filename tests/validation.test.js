const { expect } = require("@wdio/globals");
const { LoginPage, InventoryPage } = require('../pageobjects/pages');
const logger = require('../utils/logger');

describe("UC-1 Sorting Validation", () => {

    // GIVEN: a logged-in standard user on the inventory page
    describe("Given a standard_user is logged in and on the inventory page", () => {

        beforeEach(async () => {
            logger.step('Opening login page');
            await LoginPage.open();
            logger.step('Logging in as standard_user');
            await LoginPage.loginForm.usernameInput.setValue("standard_user");
            await LoginPage.loginForm.passwordInput.setValue("secret_sauce");
            await LoginPage.loginForm.logInButton.click();
            await expect(browser).toHaveUrl('https://www.saucedemo.com/inventory.html', {message: 'Expected to be on the inventory page after login'});
            logger.info('Login successful');
        });
        

        // WHEN: user sorts by price low to high
        describe('When the user selects "Price (low to high)" from the sort dropdown', () => {

            beforeEach(async () => {
                logger.step('Sorting products by price low to high');
                await InventoryPage.secondaryHeader.sortByPriceLowToHigh();
                logger.info('Sort action performed: Price (low to high)');
            });

            // THEN: prices are in ascending order
            it("Then product prices should be displayed in ascending order", async () => {
                logger.step('Retrieving all product prices');
                const prices = await InventoryPage.inventoryContainer.getAllPrices();
                const sortedPrices = [...prices].sort((a, b) => a - b);
                logger.info(`Comparing prices — displayed: [${prices}] expected: [${sortedPrices}]`);
                await expect(prices).toEqual(sortedPrices, { message: 'Product prices should be displayed in ascending order' });
                logger.info('Price sorting validation completed');
            });
            

        });

    });

});