import mysql from 'mysql2/promise';
import { env } from '../config/env.js';

export const pool = mysql.createPool({
  host: env.TIDB_HOST,
  port: Number(env.TIDB_PORT || 4000),
  user: env.TIDB_USER,
  password: env.TIDB_PASSWORD,
  database: env.TIDB_DATABASE || 'chess_edu',
  ssl: { minVersion: 'TLSv1.2' },
  connectTimeout: 30000,
  waitForConnections: true,
  connectionLimit: 5,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
});
