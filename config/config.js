import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

dotenv.config({
  path: fileURLToPath(new URL('../.env', import.meta.url)),
});

if (!process.env.MONGODB_URI) {
  throw new Error('Missing MONGODB_URI. Set it in .env.');
}

if (!process.env.JWT_SECRET) {
  throw new Error('Missing JWT_SECRET. Set it in .env.');
}

const config = {
  env: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 3000,
  jwtSecret: process.env.JWT_SECRET,
  mongoUri: process.env.MONGODB_URI,
};
export default config;
