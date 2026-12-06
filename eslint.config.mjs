import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // eslint-plugin-react cannot auto-detect the React version under ESLint 10.
  { settings: { react: { version: "19.2" } } },
  // Vendored verbatim from github.com/bilalgursen/liquid-glass: not linted to our rules.
  globalIgnores([".next/**", "next-env.d.ts", "src/components/liquid-glass/**"]),
]);
