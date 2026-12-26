import a from "eslint-config-next/core-web-vitals";
import b from "eslint-config-next/typescript";
export default [...a, ...b, { ignores: [".next/**","next-env.d.ts","node_modules/**"] }];
