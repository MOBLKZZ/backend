const express = require('express');
const app = express();
const PORT = 3000;

// Configura o backend para aceitar dados em formato JSON
app.use(express.json());

// Cria uma rota principal (quando acessar o servidor)
app.get('/', (req, res) => {
    res.json({ 
        mensagem: "Meu primeiro backend rodando no Termux!", 
        status: "Sucesso" 
    });
});

// Inicia o servidor na porta 3000
app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso na porta ${PORT}`);
});
