import { defineConfig } from "orval";

export default defineConfig({
  atomyQ: {
    input: {
      target: "./apps/api/storage/api-docs/api-docs.json",
    },
    output: {
      target: "./packages/api-client/src/generated/atomy-q.ts",
      schemas: "./packages/api-client/src/generated/model",
      mode: "split",
      client: "react-query",
      httpClient: "fetch",
      clean: true,
      prettier: true,
      override: {
        fetch: {
          includeHttpResponseReturnType: false,
        },
        mutator: {
          path: "./packages/api-client/src/fetcher.ts",
          name: "atomyQFetcher",
        },
      },
    },
  },
});
