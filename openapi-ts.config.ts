import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "./openapi/tasks.openapi.yaml",
  output: { path: "src/generated", format: "prettier" },
  plugins: [
    "@hey-api/client-fetch",
    "zod",
    {
      name: "@hey-api/sdk",
      validator: {
        response: "zod",
      },
    },
  ],
});
