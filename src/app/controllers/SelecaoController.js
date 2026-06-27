import conexao from "../database/conexao.js"
class SelecaoController {

  async index(req, res) {
    const sql = 'SELECT * FROM selecoes;'
    conexao.query(sql, async (err, result) => {
      if (err) {
        res.status(404).send(err)
      } else {
        res.status(200).json(result)
      }
    })
  }

  async show(req, res) {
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
  }
  

  async delete(req, res) {
    let id = req.params.id;
    const sql = 'DELETE FROM selecoes WHERE id=?;'
    conexao.query(sql, id, (err, result) => {
      if (err) {
        res.status(404).json(err)
      } else {
        res.status(200).json(result)
      }
    })
  }

  async create(req, res) {
    let selecao = req.body;
    const sql = 'INSERT INTO selecoes SET ?;'
    conexao.query(sql, selecao, (err, result) => {
      if (err) {
        res.status(404).json(err)
      } else {
        res.status(201).json(result)
      }
    })
  }

  async update(req, res) {
    let selecao = req.body
    let id = req.params.id
    const sql = 'UPDATE selecoes SET ? WHERE id=?;'
    conexao.query(sql, [selecao, id], (err, result) => {
      if (err) {
        res.status(404).json(err)
      } else {
        res.status(201).json(result)
      }
    })
  }
  
}

export default new SelecaoController();