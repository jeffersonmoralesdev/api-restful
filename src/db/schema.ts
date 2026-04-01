import { mysqlTable, primaryKey, unique, int, varchar, timestamp } from "drizzle-orm/mysql-core"
import { relations, sql } from "drizzle-orm"

export const user = mysqlTable("user", {
    id: int().primaryKey().autoincrement().notNull(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).unique(),
    criadoEm: timestamp("criado_em", { mode: 'string' }).default(sql`((now() - interval 3 hour))`),
    id_endereco:int("id_endereco"),
});

export const endereco = mysqlTable("endereco",{
    id_endereco:int().primaryKey().autoincrement().notNull(),
    logradouro:varchar({length:255}).notNull(),
    numero:varchar({length:6}).notNull(),
    bairro:varchar({length:255}).notNull(),
    cep:varchar({length:8}).notNull(),
    cidade:varchar({length:100}).notNull(),
    uf:varchar({length:3}).notNull(),
    
})

export const enderecoRelations = relations(endereco,({many})=>({
    user:many(user)
}))

export const userRelations = relations(user,({one})=>({
    endereco:one(endereco,{
        fields:[user.id_endereco],
        references:[endereco.id_endereco],
    }),
}));