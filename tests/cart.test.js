const { expect } = require("@wdio/globals");
const { LoginPage, InventoryPage } = require('../pageobjects/pages');
const { productsToAdd, productsToRemove } = require('../pageobjects/data/inventory-data');
const logger = require('../utils/logger');

describe("UC-2 Cart State Logic", () => {

    // GIVEN: a logged-in standard user on the inventory page
    describe("Given a standard_user is logged in and on the inventory page", () => {

        beforeEach(async () => {
            logger.step('Opening login page');
            await LoginPage.open();
            logger.step('Clearing localStorage to reset cart state');
            await browser.execute(() => localStorage.clear());
            logger.step('Logging in as standard_user');
            await LoginPage.loginForm.usernameInput.setValue("standard_user");
            await LoginPage.loginForm.passwordInput.setValue("secret_sauce");
            await LoginPage.loginForm.logInButton.click();
            await expect(browser).toHaveUrl('https://www.saucedemo.com/inventory.html', {message: 'Expected to be on the inventory page after login'});
            logger.info('Login successful');
        });
        

        //When the cart is initially empty
        it("When the cart is initially empty, Then the cart badge should not be displayed", async () => {
            logger.step('Verifying cart badge is not displayed on empty cart');
            await expect(InventoryPage.header.cartBadge).not.toBeDisplayed({message: 'Cart badge should not be displayed when the cart is empty'});
            logger.info('Empty cart badge validation completed');
        });

        // WHEN: 2 items are added to the cart
        describe('When 2 items are added to the cart', () => {

            beforeEach(async () => {
                logger.step('Adding products to cart');
                for (const index of productsToAdd) {
                    await InventoryPage.inventoryContainer.addProductByIndex(index);
                }
                logger.info(`Products added to cart: [${productsToAdd}]`);
            });

            // THEN: badge shows "2"
            it('Then the cart badge should show "2"', async () => {
                logger.step('Verifying cart badge shows "2"');
                await expect(InventoryPage.header.cartBadge).toHaveText("2", { message: 'Cart badge should show 2' });
                logger.info('Cart badge = 2 confirmed');
            });

            // WHEN: 1 item is removed
            describe('When 1 item is removed via the "Remove" button on the inventory page', () => {

                beforeEach(async () => {
                    logger.step('Removing a product from the cart');
                    await InventoryPage.inventoryContainer.removeProductByIndex(productsToRemove[0]);
                    logger.info(`Product removed from cart: index ${productsToRemove[0]}`);
                });

                // THEN: badge updates to "1"
                it('Then the cart badge should update to "1"', async () => {
                    logger.step('Verifying cart badge updates to "1"');
                    await expect(InventoryPage.header.cartBadge).toHaveText("1", { message: 'Cart badge should show 1' });
                    logger.info('Cart badge updated to 1 confirmed');
                });

            });

        });

    });

});