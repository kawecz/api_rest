import express from "express";

//mock de dados
let selecoes = [{
  id: 1, nome:"Brasil", grupo: "grupo G"
}]

const app = express();
app.use(express.json())
  
app.get("/", (req, res) => {
  res.status(200).send("Server Running!");
});

app.get("/selecoes", (req, res) => {
  res.status(200).send(selecoes);
}); 

app.post("/selecoes", (req,res)=>{
  const novaSelecao = req.body;
  selecoes.push(novaSelecao)
  res.status(201).send("Selecao Cadastrada!")
})

export default app;
