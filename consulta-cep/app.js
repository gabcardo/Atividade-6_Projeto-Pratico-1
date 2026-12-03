const express = require('express');
const router = require('./router');
const path = require('path');

const app = express();
const porta = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.use('/api/cep', router);
app.use('/api', (req,res) => {
    res.status(404).json ({erro: "Rota não encontrada"});
});
app.listen(porta, () => {
    console.log("porta iniciada em http://localhost:3000");
});
