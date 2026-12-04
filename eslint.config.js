import js from "@eslint/js";
import { globalIgnores } from "eslint/config";
import globals from "globals";
import pluginVue from "eslint-plugin-vue";
import { withVueTs, vueTsConfigs } from "@vue/eslint-config-typescript";
import prettierConfig from "@vue/eslint-config-prettier";

export default withVueTs(
  globalIgnores(["**/dist/**", "**/dist-ssr/**", "**/coverage/**"]),
  { files: ["**/*.{ts,mts,tsx,vue}"] },
  pluginVue.configs["flat/essential"],
  js.configs.recommended,
  vueTsConfigs.base,
  vueTsConfigs.eslintRecommended,
  {
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "warn",
    },
  },
  {
    files: ["postcss.config.cjs", "tailwind.config.js"],
    languageOptions: { globals: globals.node },
  },
  prettierConfig,
);
