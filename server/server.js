const express = require("express");
const cors = require("cors");
 
const app = express();
const PORT = 3000;
 
app.use(cors());
app.use(express.json());
 
app.get("/", (req, res) => {
    res.send("Servidor Express a funcionar!");
});
 
app.get("/paises", (req, res) => {
    res.json([
        {
           id: 1,
            nome: "Portugal",
            capital: "Lisboa",
            continente: "Europa",
            bandeira: "https://flagcdn.com/w80/pt.png"
        },
        {
            id: 2,
            nome: "Japão",
            capital: "Tóquio",
            continente: "Ásia",
            bandeira: "https://flagcdn.com/w80/jp.png"
        },
        {
            id: 3,
            nome: "Brasil",
            capital: "Brasília",
            continente: "América do Sul",
            bandeira: "https://flagcdn.com/w80/br.png"
        },
        {
           id: 4,
            nome: "China",
            capital: "Pequim",
            continente: "Ásia",
            bandeira: "https://flagcdn.com/w80/cn.png"
        },
        {
            id: 5,
            nome: "Dinamarca",
            capital: "Copenhaga",
            continente: "Europa",
            bandeira: "https://flagcdn.com/w80/dk.png"
        },
        {
            id: 6,
            nome: "Moçambique",
            capital: "Maputo",
            continente: "África",
            bandeira: "https://flagcdn.com/w80/mz.png"
        }
    ]);
});
 
app.listen(PORT, () => {
    console.log(`Servidor ativo em http://localhost:${PORT}`);
});