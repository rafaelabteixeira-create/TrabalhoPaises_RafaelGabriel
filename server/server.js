const express = require("express");
const cors = require("cors");
const paises = require("./paises.json");
 
const app = express();
const PORT = 3000;
 
app.use(cors());
app.use(express.json());
 
app.get("/", (req, res) => {
    res.send("Servidor Express a funcionar!");
});
 
app.get("/paises", (req, res) => {
    res.json(paises);
});
 
app.listen(PORT, () => {
    console.log(`Servidor ativo em http://localhost:${PORT}`);
});