const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const paises = require("./paises.json");
 
app.get("/", (req, res) => {
    res.send("Servidor Express a funcionar!");
});
 
app.get("/paises", (req, res) => {
    res.json(paises);
});


app.post("/criar", (req, res) => {

    const { nome, capital, continente, sigla } = req.body;

    if (!nome || !capital || !continente || !sigla) {
        return res.status(400).json({mensagem: "Nem todos os campos foram preenchidos :P"});
    }

    if (!/^[a-zA-Z]{2}$/.test(sigla)) {
        return res.status(400).json({
            mensagem: "Sigla inválida!"
        });
    }

    let id;

    if (paises.length > 0) {
        let maiorId = Math.max(...paises.map(p => p.id));
        id = maiorId + 1;
    } else {
        id = 1;
    }

    const bandeira = `https://flagcdn.com/w80/${sigla.toLowerCase()}.png`;

    const novoPais = {
        id,
        nome,
        capital,
        continente,
        bandeira
    };

    paises.push(novoPais);

    fs.writeFileSync(
        path.join(__dirname, "paises.json"),
        JSON.stringify(paises, null, 4)
    );

    res.status(201).json({
        mensagem: "País criado com sucesso!",
        pais: novoPais
    });

});



app.post("/apagar", (req, res) => {

    const { id } = req.body;

    if (!id) {
        return res.status(400).json({
            mensagem: "É necessário fornecer um ID -_-"
        });
    }

    const index = paises.findIndex(p => p.id === Number(id));

    if (index === -1) {
        return res.status(404).json({
            mensagem: "O país selecionado não existe :("
        });
    }

    paises.splice(index, 1);

    fs.writeFileSync(
        path.join(__dirname, "paises.json"),
        JSON.stringify(paises, null, 4)
    );

    res.status(200).json({
        mensagem: "País apagado. Destruído. Aniquilado."
    });

});

 
app.listen(PORT, () => {
    console.log(`Servidor ativo em http://localhost:${PORT}`);
});