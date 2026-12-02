import { resolve } from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    environmentOptions: {
      jsdom: {
        url: "https://example.com",
      },
    },
  },
  resolve: {
    alias: [
      { find: "#", replacement: resolve(import.meta.dirname, "src") },
    ],
  },
});
