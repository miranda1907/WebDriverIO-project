/**
 * Class representing the inventory container component on the page. 
 * This component contains a list of products, each with an "Add to cart" button.
 * When the item is added to the cart, the button text changes to "Remove"
 * The component also contains the price of each product, which can be retrieved and used for product sorting and price verification in the tests
 */

class InventoryContainer {

    /**
     * Getter for the "Add to cart" buttons of all products in the inventory container
     */

    get addButtons() {
        return $$('//button[contains(@class, "btn_primary") and contains(@class, "btn_inventory")]');

    }

    /**
     * Getter for all "Remove" buttons of the products in the inventory container that are added to the cart
     */

    get removeButtons() {
        return $$('//button[contains(@class, "btn_secondary") and contains(@class, "btn_inventory")]');
    }

    /**
     *Adds a product to the cart by its position on the page(index)
     * @param {number} index - Zero-based index of the product to add
     */
    async addProductByIndex(index) {
        await this.addButtons[index].click();
    }

    /**
     * Removes a product from the cart by its position on the page(index)
     * @param {number} index - Zero-based index of the product to remove
     */
    async removeProductByIndex(index) {
        await this.removeButtons[index].click();
    }

    /**
     *Scrapes and returns the prices of all products available in the inventory container
     * The prices are returned as an array of numbers by stripping the dollar sign and converting them to floats     
     */

    async getAllPrices () {
        const priceElements = await $$('//div[@class="inventory_item_price"]');

        const prices = [];

        for (const el of priceElements) {
            
            const text = await el.getText();
                
            prices.push(parseFloat(text.replace("$", "")));

        }

        return prices;
    }

}

module.exports = InventoryContainer;