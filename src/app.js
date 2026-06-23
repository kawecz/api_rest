import express from "express";
import conexao from "../database/conexao.js"

const app = express();
app.use(express.json()); //indicar para o express ler body com json

// //retornar objeto por ID
// function buscarSelecaoPorId(id) {
//   return selecoes.filter(selecao => selecao.id == id);
// }

// // pegando o index do array para deleter ou atualizar
// function buscarIndexSelecao(id) {
//   return selecoes.findIndex(selecao => selecao.id == id);
// }

// rotas da API
// rotas get
app.get("/selecoes", (req, res) => {
  const sql = 'SELECT * FROM selecoes;'
  conexao.query(sql, (err, result) => {
    if (err) {
      res.status(404).send(err)
    } else {
      res.status(200).json(result)
     }
  })
});

app.get("/selecoes/:id", (req, res) => {
  let id = req.params.id;
  const sql = 'SELECT * FROM selecoes WHERE id=?;'
  conexao.query(sql, id, (err, result) => {
    const linha = result[0]
    if (err) {
      res.status(404).json(err)
    } else {
      res.status(200).json(linha)
     }
  })
});

//rotas delete 
app.delete("/selecoes/:id", (req,res)=>{
   let id = req.params.id;
  const sql = 'DELETE FROM selecoes WHERE id=?;'
  conexao.query(sql, id, (err, result) => {
    if (err) {
      res.status(404).json(err)
    } else {
      res.status(200).json(result)
     }
  })
  
})

//rotas post
app.post("/selecoes", (req, res) => {
  let selecao = req.body
  const sql = 'INSERT INTO selecoes SET ?;'
  conexao.query(sql, selecao, (err, result) => {
    if (err) {
      res.status(400).json(err)
    } else {
      res.status(201).json(result)
     }
  })
  
});


// rotas put
app.put("/selecoes/:id", (req, res)=>{
    let selecao = req.body;
    let id = req. params.id;
    const sql = 'UPDATE selecoes SET ? WHERE id=?;'
    conexao.query(sql, [selecao, id], (err, result) => {
      if (err) {
        res.status(400).json(err)
      } else {
        res.status(200).json(result)
       }
    })
})

// fim das rotas

export default app;
