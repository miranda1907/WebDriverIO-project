/**
 * Header component 
 * Represents the global header available on all pages of the application after login
 * Contains elements such as the shopping cart badge, which indicates the number of items added to the cart
 */


class Header {

    /**
     * Getter for the shopping cart badge element
     * The cart badge only appears when there are items in the cart, otherwise, it is not present in the DOM
     */

    get cartBadge() {
        return $('//span[@class="shopping_cart_badge"]');
    }

}

module.exports = Header;