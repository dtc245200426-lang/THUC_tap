import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";

export default [
    {
        ignores: [
            "node_modules/**",
            "dist/**",
            "coverage/**"
        ]
    },

    js.configs.recommended,

    ...tseslint.configs.recommended,

    {
        files: [
            "src/**/*.ts",
            "tests/**/*.ts"
        ],

        languageOptions: {
            globals: globals.node
        },

        rules: {
            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_"
                }
            ]
        }
    }
];
