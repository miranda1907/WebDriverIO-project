/**
 * Secondary Header component
 * Represents the secondary header available on the inventory page
 * Contains the dropdown menu for sorting the products in the inventory container
 */

class SecondaryHeader {

    /**
     * Getter for the dropdown menu element used for sorting the products in the inventory container
     */

    get dropDownmenu() {
        return $('//select[@class="product_sort_container"]');
    }

    /**
     * Selects the "Price (low to high)" option from the dropdown menu to sort the products in the inventory container by price in ascending order
     */

    async sortByPriceLowToHigh() {
        await this.dropDownmenu.selectByVisibleText("Price (low to high)");
    }

}

module.exports = SecondaryHeader;