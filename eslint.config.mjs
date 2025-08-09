import reactPlugin from "eslint-plugin-react";
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default tseslint.config(
  {
    ignores: ["src/components/ui/**", "dist/**", "node_modules/**"],
  },
  eslint.configs.recommended,
  tseslint.configs.strict,
  tseslint.configs.stylistic,
  reactPlugin.configs.flat.all,
  {
    files: ["**/*.{js,mjs,cjs,jsx,mjsx,ts,tsx,mtsx}"],
    ...reactPlugin.configs.flat.recommended,
    languageOptions: {
      ...reactPlugin.configs.flat.recommended.languageOptions,
      globals: {
        ...globals.serviceworker,
        ...globals.browser,
      },
    },
    settings: {
      react: {
        version: "detect",
      },
    },
    rules: {
      "react/jsx-indent": "off",
      "react/react-in-jsx-scope": "off",
      "react/jsx-filename-extension": "off",
      "react/jsx-indent-props": "off",
      "react/jsx-sort-props": "off",
      "react/no-multi-comp": "off",
      "react/jsx-max-depth": "off",
      "react/prefer-read-only-props": "off",
      "react/jsx-max-props-per-line": "off",
      "react/forbid-component-props": "off",
      "react/jsx-newline": "off",
      "react/jsx-props-no-spreading": "off",
      "react/function-component-definition": "off",
      "react/jsx-one-expression-per-line": "off",
      "react/jsx-no-literals": "off",
      "react/jsx-curly-newline": "off",
      "react/jsx-handler-names": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "react/jsx-no-bind": [
        "error",
        {
          ignoreDOMComponents: false,
          ignoreRefs: false,
          allowArrowFunctions: true,
          allowFunctions: false,
          allowBind: false,
        },
      ],
    },
  },
  reactHooks.configs["recommended-latest"]
);
