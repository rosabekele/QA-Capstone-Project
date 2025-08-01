import loginData from "../fixtures/loginData.json";
import LoginPage from "../pages/LoginPage";

describe("Login Module - OrangeHRM", () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  loginData.forEach((data, index) => {
    it(`Login Test Case ${index + 1}: ${data.username || "empty"} | ${
      data.password || "empty"
    }`, () => {
      if (data.username) {
        LoginPage.enterUsername(data.username);
      }

      if (data.password) {
        LoginPage.enterPassword(data.password);
      }

      LoginPage.clickLogin();

      if (data.valid) {
        cy.url().should("include", "/dashboard");
      } else {
        if (data.username === "" && data.password === "") {
          // No error message appears — just confirm login didn't work
          cy.url().should("include", "/auth/login");
        } else {
          LoginPage.getErrorMessage().should("contain", "Invalid credentials");
        }
      }
    });
  });
});


