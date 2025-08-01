class CandidatesPage {
  navigateToRecruitmentTab() {
    cy.get(
      'a[href="/web/index.php/recruitment/viewRecruitmentModule"]'
    ).click();
    cy.url().should("include", "/recruitment/viewCandidates");
  }

  clickAddButton() {
    cy.contains("button", "Add").should("be.visible").click();
  }

  fillCandidateDetails({ firstName, lastName, email }) {
    if (firstName) cy.get('input[name="firstName"]').type(firstName);
    if (lastName) cy.get('input[name="lastName"]').type(lastName);
    if (email) cy.get('input[type="email"]').type(email);
  }

  uploadResume(filePath) {
    cy.get('input[type="file"]').selectFile(filePath, { force: true });
  }

  saveCandidate() {
    cy.get('button[type="submit"]').click();
  }

  getSuccessToast() {
    return cy.get(".oxd-toast");
  }

  searchCandidate(name) {
    cy.get(".oxd-autocomplete-text-input > input")
      .should("be.visible")
      .clear()
      .type(name);
    cy.contains("button", "Search").click();
  }

  selectJobTitle(jobTitle) {
    cy.get("label")
      .contains("Job Title")
      .parent()
      .parent()
      .within(() => {
        cy.get("div.oxd-select-text").click();
        cy.contains(".oxd-select-dropdown > *", jobTitle).click();
      });
  }

  selectHiringManager(managerName) {
    cy.get("label")
      .contains("Hiring Manager")
      .parent()
      .parent()
      .within(() => {
        cy.get("input").type(managerName);
        cy.contains(".oxd-autocomplete-option", managerName).click();
      });
  }
}

export default new CandidatesPage();
