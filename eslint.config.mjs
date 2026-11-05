import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
	// Global ignores
	globalIgnores([
		'**/node_modules/**',
		'**/dist/**',
		'**/.next/**',
		'**/build/**',
		'**/out/**',
		'**/coverage/**',
		'**/.turbo/**',
		'**/next-env.d.ts',
		'**/*.tsbuildinfo',
		'.npm-cache/**',
		'.husky/_/**',
		'apps/api/drizzle/**',
	]),

	// Shared JavaScript + TypeScript rules
	{
		files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
		extends: [js.configs.recommended],
		languageOptions: {
			ecmaVersion: 2022,
			globals: globals.node,
		},
	},

	// Next.js-specific rules
	{
		files: ['apps/web/**/*.{js,jsx,mjs,ts,tsx,mts,cts}'],
		extends: [nextVitals],
		languageOptions: {
			globals: {
				...globals.node,
				...globals.browser,
			},
		},
		settings: {
			next: {
				rootDir: 'apps/web/',
			},
		},
	},

	// Strict, type-aware TypeScript rules for BOTH projects
	{
		files: ['**/*.{ts,tsx,mts,cts}'],
		extends: [tseslint.configs.strictTypeChecked, tseslint.configs.stylisticTypeChecked],
		languageOptions: {
			parser: tseslint.parser,
			parserOptions: {
				projectService: {
					allowDefaultProject: ['apps/api/drizzle.config.ts'],
					defaultProject: 'apps/api/tsconfig.json',
				},
				tsconfigRootDir: import.meta.dirname,
			},
		},
		rules: {
			'@typescript-eslint/consistent-type-imports': [
				'error',
				{
					prefer: 'type-imports',
					fixStyle: 'inline-type-imports',
				},
			],
			'@typescript-eslint/no-explicit-any': 'error',
			'@typescript-eslint/no-extraneous-class': [
				'error',
				{
					allowWithDecorator: true,
				},
			],
			'@typescript-eslint/no-floating-promises': 'error',
			'@typescript-eslint/no-misused-promises': [
				'error',
				{
					checksVoidReturn: false,
				},
			],
			'@typescript-eslint/no-unnecessary-condition': 'error',
			'@typescript-eslint/prefer-nullish-coalescing': 'error',
			'@typescript-eslint/switch-exhaustiveness-check': 'error',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
					caughtErrorsIgnorePattern: '^_',
				},
			],
			'@typescript-eslint/restrict-template-expressions': [
				'error',
				{
					allowNumber: true,
				},
			],
		},
	},

	// Browser JavaScript in the web app
	{
		files: ['apps/web/public/**/*.js'],
		languageOptions: {
			globals: globals.browser,
		},
	},

	// Disable ESLint formatting rules that conflict with Prettier
	prettier,
]);
