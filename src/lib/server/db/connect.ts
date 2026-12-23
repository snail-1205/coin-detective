import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const poolConnection = mysql.createPool({
    host: process.env.SQL_HOST,
    port: 3306,
    user: "root",
    password: process.env.SQL_PASSWORD,
    database: "core",
    multipleStatements: true,
    connectionLimit: 3,
    timezone: "Asia/Seoul",
});

export const db = drizzle(poolConnection, { schema, mode: "default" });
