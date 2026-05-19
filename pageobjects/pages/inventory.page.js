/**
 * Inventory Page
 * Represents the inventory page of the application (https://www.saucedemo.com/inventory.html)
 * Contains the global header, secondary header and the inventory container components,
 * providing a single access point for all interactions on the inventory page.  
 */

const Header = require('../components/header.component'); 
const SecondaryHeader = require('../components/secondary-header.component'); 
const InventoryContainer = require('../components/inventory-container.component'); 

class InventoryPage {

    /**
     * initializes the components available on the inventory page
     * Each component maps to a distinct section of the page 
     */

    constructor() {
        this.header = new Header(); //global header with cart badge
        this.secondaryHeader = new SecondaryHeader(); // sort dropdown menu
        this.inventoryContainer = new InventoryContainer(); // product list
    }
}

/**
 * Exports a singleton instance of the Inventory page ensuring the same instance is shared across all tests
 */
module.exports = new InventoryPage();