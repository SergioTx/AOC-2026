import { defineConfig } from 'oxfmt';

export default defineConfig({
  tabWidth: 2,
  semi: true,
  useTabs: false,
  singleQuote: true,
  arrowParens: 'always',
  bracketSpacing: true,
  htmlWhitespaceSensitivity: 'css',
  printWidth: 120,
  proseWrap: 'preserve',
  quoteProps: 'as-needed',
  trailingComma: 'es5',
  jsxSingleQuote: true,
  sortPackageJson: false,
  ignorePatterns: ['node_modules'],
  overrides: [],
});
