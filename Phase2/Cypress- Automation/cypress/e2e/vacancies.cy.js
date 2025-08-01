import vacancyData from "../fixtures/vacancyData.json";
import VacanciesPage from "../pages/VacanciesPage";
import LoginPage from "../pages/LoginPage";

describe("Vacancies Module - OrangeHRM", () => {
  // ✅ Before each test: login and go to the Vacancies tab
  beforeEach(() => {
    cy.visit("/");
    LoginPage.enterUsername("Admin");
    LoginPage.enterPassword("admin123");
    LoginPage.clickLogin();
    VacanciesPage.navigateToVacanciesTab();
  });

  // ✅ 1. Add or Validate Vacancies using test data
  vacancyData.forEach((data, index) => {
    it(`Test ${index + 1}: ${data.vacancyName || "NoName"} - ${
      data.valid ? "Valid" : "Invalid"
    }`, () => {
      VacanciesPage.clickAddButton(); // Open add form

      // Fill in the form with data from JSON
      VacanciesPage.fillVacancyForm({
        jobTitle: data.jobTitle,
        vacancyName: data.vacancyName,
        hiringManager: data.hiringManager,
        numberOfPositions: data.numberOfPositions,
        description: data.description,
      });

      VacanciesPage.clickSave(); // Click Save

      if (data.valid) {
        // ✅ If data is valid, assert success message
        VacanciesPage.getSuccessToast().should("exist");
      } else {
        // ❌ If invalid, stay on the same page
        cy.url().should("include", "addVacancy");
      }
    });
  });

  // ✅ 2. Search vacancies using filters (Job Title, Manager, Vacancy Name)
  it("Search vacancies using filters", () => {
    VacanciesPage.navigateToVacanciesTab(); // Ensure on search screen

    VacanciesPage.searchVacancy({
      jobTitle: "QA Engineer",
      hiringManager: "Peter Anderson",
      vacancyName: "Junior QA",
    });

    VacanciesPage.validateSearchResult("Junior QA"); // Confirm correct result
  });

  // ✅ 3. Search using only job title
  it("Search using only job title", () => {
    VacanciesPage.searchVacancy({ jobTitle: "DevOps Engineer" });
    VacanciesPage.validateSearchResult("Cloud Pipeline Specialist");
  });

  // ✅ 4. Search with invalid vacancy name (no result)
  it("Search with invalid vacancy name shows no results", () => {
    VacanciesPage.searchVacancy({ vacancyName: "NotExist123" });
    cy.get(".orangehrm-container").should("not.contain", "NotExist123");
  });
});
