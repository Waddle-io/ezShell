import { defineConfig } from "vitest/config";
import { existsSync } from "node:fs";
import path from "node:path";

const localEnvFile = path.resolve(__dirname, ".env.local");
if (existsSync(localEnvFile)) process.loadEnvFile(localEnvFile);

export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname) } },
  test: { environment: "node", testTimeout: 20000, hookTimeout: 20000, fileParallelism: false },
});
