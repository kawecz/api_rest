import express from "express";

//mock de dados
let selecoes = [
  {
    id: 1,
    nome: "Brasil",
    grupo: "grupo G",
  },
  {
    id: 2,
    nome: "Argentina",
    grupo: "grupo C",
  }
];

//retornar objeto por ID
function buscarSelecaoPorId(id) {
  return selecoes.filter(selecao => selecao.id == id);
}

// pegando o index do array para deleter ou atualizar
function buscarIdSelecao(id) {
  return selecoes.findIndex(selecao => selecao.id == id);
}

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("Server Running!");
});

app.get("/selecoes", (req, res) => {
  res.status(200).send(selecoes);
});

app.get("/selecoes/:id", (req, res) => {
  let index = req.params.id;
  //console.log(index)
  res.json(buscarSelecaoPorId(index));
});

app.delete("/selecoes/:id", (req,res)=>{
  let id = req.params.id
  let index = buscarIdSelecao(id)
  selecoes.splice(index, 1)  
  res.send(`Seleção com id ${id}  deletada com sucesso!`)
})

app.post("/selecoes", (req, res) => {
  const novaSelecao = req.body;
  selecoes.push(novaSelecao);
  res.status(201).send("Selecao Cadastrada!");
});

export default app;
