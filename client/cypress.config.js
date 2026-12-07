import { defineConfig } from 'cypress';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

// Read admin login from the project's .env (never committed to GitHub)
dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)), quiet: true });

export default defineConfig({
  e2e: {
    // Test the local server by default; override with CYPRESS_BASE_URL to test the Render site
    baseUrl: process.env.CYPRESS_BASE_URL || 'http://localhost:3000',
    video: true,
    screenshotOnRunFailure: true,
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 10000,
    env: {
      adminEmail: process.env.ADMIN_EMAIL,
      adminPassword: process.env.ADMIN_PASSWORD,
    },
  },
});
