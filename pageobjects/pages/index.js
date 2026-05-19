/**
 * Pages Index
 * Central export file for all page objects in the project.
 * Provides a single import point for all pages used across the test suite,
 * avoiding the need to import each page individually in every test file.
 */

const LoginPage = require('./login.page');
const InventoryPage = require('./inventory.page');

module.exports = {
    LoginPage,
    InventoryPage
};