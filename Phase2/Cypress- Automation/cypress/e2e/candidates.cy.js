import LoginPage from "../pages/LoginPage";
import CandidatesPage from "../pages/CandidatesPage";
import candidateData from "../fixtures/candidateData.json";

describe("Candidates Module - OrangeHRM", () => {
  beforeEach(() => {
    // Visit login page
    cy.visit("/");
    LoginPage.enterUsername("Admin");
    LoginPage.enterPassword("admin123");
    LoginPage.clickLogin();

    // Navigate to Recruitment tab
    CandidatesPage.navigateToRecruitmentTab();
  });

  candidateData.forEach((data, index) => {
    it(`Test ${index + 1}: Add/Search Candidate | ${
      data.firstName || "NoFirst"
    } ${data.lastName || "NoLast"}`, () => {
      if (data.testType === "valid") {
        // Add candidate with valid data
        CandidatesPage.clickAddButton();
        CandidatesPage.fillCandidateDetails(data);
        CandidatesPage.uploadResume("cypress/fixtures/sample_resume.pdf");
        CandidatesPage.saveCandidate();

        // Assert success toast
        CandidatesPage.getSuccessToast().should("contain", "Successfully");

        // Search and assert result
        CandidatesPage.searchCandidate(`${data.firstName} ${data.lastName}`);
        cy.get(".oxd-table-cell").should("contain", data.email);
      }

      if (data.testType === "missingField") {
        CandidatesPage.clickAddButton();
        CandidatesPage.fillCandidateDetails(data);
        CandidatesPage.uploadResume("cypress/fixtures/sample_resume.pdf");
        CandidatesPage.saveCandidate();

        // Assert required field error
        cy.get(".oxd-input-field-error-message").should("be.visible");
      }

      if (data.testType === "invalidEmail") {
        CandidatesPage.clickAddButton();
        CandidatesPage.fillCandidateDetails(data);
        CandidatesPage.uploadResume("cypress/fixtures/sample_resume.pdf");
        CandidatesPage.saveCandidate();

        cy.get(".oxd-input-field-error-message").should(
          "contain",
          "Expected email format"
        );
      }

      if (data.testType === "duplicateEmail") {
        // First attempt to add candidate
        CandidatesPage.clickAddButton();
        CandidatesPage.fillCandidateDetails(data);
        CandidatesPage.uploadResume("cypress/fixtures/sample_resume.pdf");
        CandidatesPage.saveCandidate();
        CandidatesPage.getSuccessToast().should("contain", "Successfully");

        // Second attempt (duplicate)
        CandidatesPage.clickAddButton();
        CandidatesPage.fillCandidateDetails(data);
        CandidatesPage.uploadResume("cypress/fixtures/sample_resume.pdf");
        CandidatesPage.saveCandidate();

        cy.get(".oxd-toast").should("contain", "Already exists");
      }

      if (data.testType === "search") {
        if (data.jobTitle) {
          CandidatesPage.selectJobTitle(data.jobTitle);
        }

        if (data.hiringManager) {
          CandidatesPage.selectHiringManager(data.hiringManager);
        }

        CandidatesPage.searchCandidate(data.name);

        cy.get(".oxd-table").should("contain", data.name);
      }
    });
  });
});












