const express = require('express');
const cors = require('cors'); // 1. IMPORTA O CORS
const app = express();
const PORT = 3000;

app.use(cors()); // 2. ATIVA O CORS (Libera para qualquer origem)
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ 
        mensagem: "Meu primeiro backend rodando no Termux!", 
        status: "Sucesso" 
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso na porta ${PORT}`);
});
