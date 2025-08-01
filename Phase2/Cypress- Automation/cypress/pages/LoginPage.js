class LoginPage {
  visit() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
      // "/web/index.php/auth/login"
    );
      }

  enterUsername(username) {
    cy.get(":nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input")
      .clear()
      .type(username); 
  }

  enterPassword(password) {
    cy.get(":nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input")
      .clear()
      .type(password); 
  }

  clickLogin() {
    cy.get(".oxd-button").click(); 
  }

  getErrorMessage() {
    return cy.get(".oxd-alert-content-text");
  }
}

export default new LoginPage();


// ✅ Summary
// Our LoginPage.js encapsulates all actions related to the login screen:

// Opening the page

// Filling in credentials

// Clicking login

// Reading error messages
