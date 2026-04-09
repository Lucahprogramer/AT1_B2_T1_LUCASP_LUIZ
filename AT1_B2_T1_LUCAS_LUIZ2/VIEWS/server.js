const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use((req, res, next) => {
    console.log(`[Middleware] Acesso à rota: ${req.url} | Método: ${req.method}`);
    next(); 
});


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'home.html'));
});

app.get('/aluno1', (req, res) => {
    res.sendFile(path.join(__dirname, 'descricaodoaluno1luiz.html'));
});

app.get('/aluno2', (req, res) => {
    res.sendFile(path.join(__dirname, 'descricaodoaluno2lucas.html'));
});

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, '404.html'));
});


app.listen(port, () => {
    console.log(`Servidor rodando!! ${port}`);
});