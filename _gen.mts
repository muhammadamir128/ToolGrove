import { writeFileSync } from "node:fs";
import { logoTileSvg } from "./src/lib/logo.ts";
writeFileSync("public/logo.svg", logoTileSvg(512));
writeFileSync("public/favicon.svg", logoTileSvg(64));
