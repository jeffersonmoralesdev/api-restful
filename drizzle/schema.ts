import { mysqlTable, mysqlSchema, AnyMySqlColumn, primaryKey, int, varchar, unique, timestamp } from "drizzle-orm/mysql-core"
import { sql } from "drizzle-orm"

export const endereco = mysqlTable("endereco", {
	idEndereco: int("id_endereco").autoincrement().notNull(),
	logradouro: varchar({ length: 255 }).notNull(),
	numero: varchar({ length: 6 }).notNull(),
	bairro: varchar({ length: 255 }).notNull(),
	cep: varchar({ length: 8 }).notNull(),
	cidade: varchar({ length: 100 }).notNull(),
	uf: varchar({ length: 3 }).notNull(),
},
(table) => [
	primaryKey({ columns: [table.idEndereco], name: "endereco_id_endereco"}),
]);

export const user = mysqlTable("user", {
	id: int().autoincrement().notNull(),
	name: varchar({ length: 255 }).notNull(),
	email: varchar({ length: 255 }),
	criadoEm: timestamp("criado_em", { mode: 'string' }).default(sql`((now() - interval 3 hour))`),
},
(table) => [
	primaryKey({ columns: [table.id], name: "user_id"}),
	unique("user_email_unique").on(table.email),
]);
