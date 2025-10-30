const express = require("express");
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Bienvenue sur notre /API Express !');
});

app.listen(PORT, () => {
    console.log(`serveur en ecoute sur http://localhost:${PORT}`);
});