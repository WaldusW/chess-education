import { config } from 'dotenv';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
// server/src/config -> ../../../.env = project root
config({ path: resolve(__dirname, '../../../.env') });

export const env = {
  PORT: Number(process.env.PORT || 4000),
  JWT_SECRET: process.env.JWT_SECRET || 'dev_only_change_me',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
  TIDB_HOST: process.env.TIDB_HOST,
  TIDB_PORT: process.env.TIDB_PORT || '4000',
  TIDB_USER: process.env.TIDB_USER,
  TIDB_PASSWORD: process.env.TIDB_PASSWORD,
  TIDB_DATABASE: process.env.TIDB_DATABASE || 'chess_edu',
};
