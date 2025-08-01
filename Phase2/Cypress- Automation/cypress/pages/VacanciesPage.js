class VacanciesPage {
  navigateToVacanciesTab() {
    cy.get(
      'a[href="/web/index.php/recruitment/viewRecruitmentModule"]'
    ).click();
    cy.contains("a", "Vacancies").click();
    cy.url().should("include", "/recruitment/viewJobVacancy");
  }

  clickAddButton() {
    cy.contains("button", "Add").should("be.visible").click();
    cy.url().should("include", "/recruitment/addJobVacancy");
  }

  fillVacancyForm({ jobTitle, vacancyName, hiringManager }) {
    if (jobTitle) {
      cy.get("label")
        .contains("Job Title")
        .parent()
        .parent()
        .within(() => {
          cy.get("div.oxd-select-text").click();
        });
      cy.get(".oxd-select-dropdown")
        .contains(jobTitle)
        .should("be.visible")
        .click();
    }

    if (vacancyName) {
      cy.get('input[placeholder="Type vacancy name"]')
        .should("be.visible")
        .clear()
        .type(vacancyName);
    }

    if (hiringManager) {
      cy.get("label")
        .contains("Hiring Manager")
        .parent()
        .parent()
        .within(() => {
          cy.get("input").should("be.visible").type(hiringManager);
        });

      cy.get(".oxd-autocomplete-option")
        .contains(hiringManager)
        .should("be.visible")
        .click();
    }
  }

  clickSaveButton() {
    cy.get('button[type="submit"]').click();
  }

  getSuccessToast() {
    return cy.get(".oxd-toast").should("be.visible");
  }

  searchByJobTitle(jobTitle) {
    cy.get("label")
      .contains("Job Title")
      .parent()
      .parent()
      .within(() => {
        cy.get("div.oxd-select-text").click();
      });
    cy.get(".oxd-select-dropdown")
      .contains(jobTitle)
      .should("be.visible")
      .click();
  }

  searchByVacancyName(vacancyName) {
    cy.get("label")
      .contains("Vacancy")
      .parent()
      .parent()
      .within(() => {
        cy.get("div.oxd-select-text").click();
      });
    cy.get(".oxd-select-dropdown")
      .contains(vacancyName)
      .should("be.visible")
      .click();
  }

  searchByHiringManager(hiringManager) {
    cy.get("label")
      .contains("Hiring Manager")
      .parent()
      .parent()
      .within(() => {
        cy.get("input").type(hiringManager);
      });

    cy.get(".oxd-autocomplete-option")
      .contains(hiringManager)
      .should("be.visible")
      .click();
  }

  clickSearchButton() {
    cy.contains("button", "Search").click();
  }

  verifyNoResultsFound() {
    cy.get(".orangehrm-horizontal-padding").should(
      "contain",
      "No Records Found"
    );
  }

  logout() {
    cy.get(".oxd-userdropdown-tab").click();
    cy.contains("Logout").click();
  }
}

export default new VacanciesPage();

