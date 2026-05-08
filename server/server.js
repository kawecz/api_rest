import app from "../src/app.js";

import conexao from "../database/connection.js";

const PORT = 3000;

// fazer a conexao
conexao.connect((error) => {
  if (error) {
    console.error("Erro ao conectar ao banco de dados:", error);
  } else {
    console.log("Conexão bem-sucedida ao banco de dados!");


    app.listen(PORT, () => {
      console.log(`server running on port http://localhost:${PORT}`);
    });
  }
  
});
