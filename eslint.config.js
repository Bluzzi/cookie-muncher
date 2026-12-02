import { eslintConfig } from "@bluzzi/eslint-config";

export default eslintConfig({
  typescript: { tsconfigPath: "./tsconfig.json" },
}, {
  rules: {
    "@typescript-eslint/strict-boolean-expressions": ["off"],
  },
});
