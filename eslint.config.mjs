import { defineConfig } from "eslint/config";
import { node, jest } from "globals";
import {
    parser as tseslintParser,
    plugin as tseslintPlugin,
    configs as tseslintConfig,
} from "typescript-eslint";
import eslintPluginPrettier from "eslint-plugin-prettier";
import * as prettierRecommendedConfig from "eslint-plugin-prettier/recommended";

export default defineConfig([
    {
        languageOptions: {
            parser: tseslintParser,

            parserOptions: {
                project: "tsconfig.json",
                tsconfigRootDir: __dirname,
            },

            sourceType: "module",

            globals: {
                ...node,
                ...jest,
            },
        },

        plugins: { tseslintPlugin, eslintPluginPrettier },

        extends: [...tseslintConfig.recommended, prettierRecommendedConfig],

        ignores: ["eslint.config.mjs"],
        rules: {
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/explicit-function-return-type": "off",
            "@typescript-eslint/explicit-module-boundary-types": "off",
        },
    },
]);
