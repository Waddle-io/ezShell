import { existsSync } from "node:fs";
import { resolve } from "node:path";

const localEnvFile = resolve(process.cwd(), ".env.local");
if (existsSync(localEnvFile)) process.loadEnvFile(localEnvFile);
