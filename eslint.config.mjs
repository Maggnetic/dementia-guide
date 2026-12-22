import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

// The full recommended accessibility rules. eslint-config-next switches on
// only six of them.
const plugin = nextVitals.find((c) => c.plugins?.["jsx-a11y"])?.plugins[
  "jsx-a11y"
];
if (!plugin) throw new Error("eslint-config-next no longer ships jsx-a11y");

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      ...plugin.configs.recommended.rules,
      // Safari drops list semantics when list styling is removed.
      "jsx-a11y/no-redundant-roles": ["error", { ul: ["list"], ol: ["list"] }],
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  globalIgnores([
    ".next/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
  ]),
]);
