import conexao from "../database/conexao.js"
class SelecaoRepository {
    //CRUD
   create(selecao) { 
    const sql = 'INSERT INTO selecoes SET ?;'
    return new Promise((resolve, reject) => {
      conexao.query(sql, selecao, (err, result) => {
        if (err) {
          reject(err)
        } else {
          resolve(result)
        }
      })  
    })
  }
  
  findAll() {
    const sql = 'SELECT * FROM selecoes;'
    return new Promise((resolve, reject) => {
      conexao.query(sql, (err, result) => {
        if (err) {
          reject(err)
        } else {
          resolve(result)
        }
      })
    })
  }
  findById(id) { 
    const sql = 'SELECT * FROM selecoes WHERE id=?;'
    return new Promise((resolve, reject) => {
      conexao.query(sql, id, (err, result) => {
        if (err) {
          reject(err)
        } else {
          resolve(result)
        }
      })
    })
  }
  
  update(selecao, id) { 
    const sql = 'UPDATE selecoes SET ? WHERE id=?;'
    return new Promise((resolve, reject) => {
      conexao.query(sql, [selecao, id], (err, result) => {
        if (err) {
          reject(err)
        } else {
          resolve(result)
        }
      })
    })
  }
  
  delete(id) { 
    const sql = 'DELETE FROM selecoes WHERE id=?;'
    return new Promise((resolve, reject) => {
      conexao.query(sql, id, (err, result) => {
        if (err) {
          reject(err)
        } else {
          resolve(result)
        }
      })
    })
  }
  
}

export default new SelecaoRepository();