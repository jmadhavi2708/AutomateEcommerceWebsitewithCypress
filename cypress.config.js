import { defineConfig  } from "cypress";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import browserify from "@cypress/browserify-preprocessor"
import { preprendTransformerToOptions } from "@badeball/cypress-cucumber-preprocessor/browserify";


async function setupNodeEvents(on, config) {
  // Add cucumber preprocessor plugin
  await addCucumberPreprocessorPlugin(on, config);

  // Default browserify options
  const options = browserify.defaultOptions;

  on(
    "file:preprocessor",
    browserify(preprendTransformerToOptions(config, options))
  );

  return config;
}

module.exports = defineConfig({
  e2e: {
    setupNodeEvents,
    specPattern: "**/*.feature", // Make sure Cypress looks for .feature files
    supportFile: false,          // Adjust if you have a support file
  },
});