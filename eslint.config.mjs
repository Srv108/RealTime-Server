import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import prettier from "eslint-plugin-prettier";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],

    languageOptions: {
      globals: globals.node,
    },

    plugins: {
      prettier,
    },

    rules: {
      "prettier/prettier": "error",
    },
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,
]);
