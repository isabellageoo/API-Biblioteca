import "reflect-metadata";
import { Datasource } from "typeorm";
import { Livro } from "../entity/Livro";

export const AppDataSource = new DataSource({
    type: "sqlite",
    database: "biblioteca.db",
    synchorize: true,
    logging: false,
    entities: [Livro,]
});