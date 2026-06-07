require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. HELMET: Protege cabeçalhos HTTP
app.use(helmet());

// 2. CORS: Gerencia permissões de acesso (configure conforme necessário)
app.use(cors());

// 3. RATE LIMIT: Limita o número de requisições por IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // limite de 100 requisições por IP
  message: 'Muitas requisições deste IP, tente novamente mais tarde.'
});
app.use(limiter);

// 4. JSON: Middleware para ler requisições em JSON
app.use(express.json());

// Exemplo de rota simples
app.get('/', (req, res) => {
    res.send('API Segura rodando!');
});

app.listen(PORT, () => {
    console.log(`Aplicação ativa na porta ${PORT}`);
});