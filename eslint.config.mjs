import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // Tool inputs and admin rows are loosely typed; tightening them is separate work.
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "warn",
      // Reading browser state after mount needs an effect; keep it visible, not fatal.
      "react-hooks/set-state-in-effect": "warn",
      // Images here are blobs, data URLs and avatars that next/image cannot optimise.
      "@next/next/no-img-element": "off",
      "react/no-unescaped-entities": "off",
    },
  },
  { ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts"] },
];

export default eslintConfig;
