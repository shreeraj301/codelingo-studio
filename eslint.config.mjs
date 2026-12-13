import ts from "typescript-eslint";
export default [
  {
    files: ["src/**/*.{ts,tsx,js,jsx}"],
    languageOptions: {
      parser: ts.parser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { "@typescript-eslint": ts.plugin },
    rules: {
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      "no-undef": "off",
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
];
