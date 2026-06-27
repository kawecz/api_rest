import express from "express";
import SelecaoController from "./app/controllers/SelecaoController.js"

const app = express();
app.use(express.json()); //indicar para o express ler body com json

// rotas get
app.get("/selecoes", SelecaoController.index)
app.get("/selecoes/:id",SelecaoController.show );
//rotas post
app.post("/selecoes", SelecaoController.create);
// rotas put
app.put("/selecoes/:id", SelecaoController.update)
//rotas delete 
app.delete("/selecoes/:id",SelecaoController.delete);

export default app;
