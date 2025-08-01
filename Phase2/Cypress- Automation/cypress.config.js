const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners if needed
    },
    // baseUrl: This sets the default domain for all your test visits.
    baseUrl: "https://opensource-demo.orangehrmlive.com",
    pageLoadTimeout: 100000, // ✅ increase timeout for slow sites
    // Controls how many times a test should retry if it fails.
    retries: {
      runMode: 2,
      openMode: 0,
    },
  },
  //Mochawesome report configuration

  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: true,
    json: true,
  },
});

// mochawesome=Generates clean, readable test reports in both HTML and JSON formats