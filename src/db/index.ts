import dotenv from "dotenv";
dotenv.config()
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise"
import * as schema from "./schema.ts"

/*
cria uma conecão com bando de dados apenas um usuario porvez pode chamar no banco 

const connection = await mysql.createConnection({
    host:process.env.DB_HOST!,
    user:process.env.DB_USER!,
    database:process.env.DB_DATABASE!,
    password:process.env.DB_PASSWORD!,
})*/

const poolConnection = mysql.createPool({
    host:process.env.DB_HOST!,
    user:process.env.DB_USER!,
    database:process.env.DB_DATABASE!,
    password:process.env.DB_PASSWORD!,
})
export const db = drizzle(poolConnection,{schema, mode:"default"});

