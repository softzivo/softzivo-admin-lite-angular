// @ts-check
const angular = require("angular-eslint");
const eslint = require("@eslint/js");
const { defineConfig } = require("eslint/config");
const tseslint = require("typescript-eslint");

module.exports = defineConfig([
  {
    files: ["**/*.ts"],
    extends: [eslint.configs.recommended, tseslint.configs.recommended, angular.configs.tsRecommended],
    // Lints the templates inside the components too.
    processor: angular.processInlineTemplates,
  },
  {
    files: ["**/*.html"],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    rules: {
      // This component brings its own icons.
      "@angular-eslint/template/elements-content": ["error", { allowList: ["appThemeButton"] }] ,
      // Dialogs, tabs and the search list handle their keys on another element than their clicks.
      "@angular-eslint/template/click-events-have-key-events": "off",
      "@angular-eslint/template/interactive-supports-focus": "off",
    },
  },
]);
