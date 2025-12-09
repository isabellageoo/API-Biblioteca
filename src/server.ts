import express from "express";
import { AppDataSource }from "./database/data-source";
import livrosRoutes from "./routes/livroRoutes";

const app = express();
app.use(express.json());

app.use("/api/livros", livrosRoutes);

AppDataSource.initialize().then(() => {
    console.log("Database conectado!");
    app.listen(3000, () => console.log("Server rodando na porta 3000"));
})
.catch((err) => console.error("Erro ao conectar no banco: ", err));