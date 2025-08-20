import { defineWorkspace } from 'vitest/config';
// use for several different repos in one workspace

export default defineWorkspace([
  {
    extends: './vite.config.js',
    test: {
      include: ["**/*.node.test.{js,jsx}"],
      name: "happy-dom",
      environment: 'happy-dom',
    }
  }, {
    extends: "./vite.config.js",
    test: {
      setupFiles: ["vitest-browser-react"],
      include: ["**/*.browser.test.{js,jsx}"],
      name: "browser",
      browser: {
        provider: 'playwright',
        enabled: true,
        name: "chromium",
      }
    }
  }
]);