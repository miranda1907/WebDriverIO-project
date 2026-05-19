/**
 * Login Form component
 * represents the login form for the login page of the application
 * Contains the username input field, password input field and the login button elements
 */

class LoginForm {

   /**
    * Getter for the username input field
    */

   get usernameInput() {
    return $('//input[@id="user-name"]');
   }

   /**
    * Getter for the password input field
    */
   get passwordInput() {
    return $('//input[@id="password"]');
   }

   /**
    * Getter for the login button element
    */

   get logInButton () {
    return $('//input[@id="login-button"]');
   }

}

module.exports = LoginForm;