/**
 * Login Page Object
 * Represents the login page of the application (https://www.saucedemo.com/)
 * Serves as the entry point for all tests, as every test begins with logging in.
 */


const LoginForm = require('../components/login-form.component');

class LoginPage {
    /**
     * Initialises the LoginPage by creating an instance of the LoginForm component.
     */
    constructor() {
        this.loginForm =  new LoginForm(); //form containing username, password and login button
    }

    /**
     * Opens the login page by navigating to the base URL ("/").
     */

    open() {
        return browser.url("/");
    }
}

/**
 * Exports an instance of the LoginPage class, allowing it to be imported and used in test files.
 */
module.exports = new LoginPage();