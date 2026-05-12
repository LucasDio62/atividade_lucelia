const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

// Variáveis para simular o banco de dados
let tentativasFalhas = 0;
let contaBloqueada = false;

app.post('/login', (req, res) => {
    const { email, senha } = req.body;

    // 1. Segurança contra ataques (SQL Injection)
    // Se o texto tiver comandos comuns de injeção, bloqueia na hora (Retorna 403 Forbidden)
    if (email.includes("' OR '1'='1") || senha.includes("' OR '1'='1")) {
        return res.status(403).json({ erro: 'Tentativa de SQL Injection detectada e bloqueada!' });
    }

    // 2. Bloqueio após tentativas inválidas
    if (contaBloqueada) {
        return res.status(423).json({ erro: 'Conta bloqueada por excesso de tentativas.' }); // 423 Locked
    }

    // Login com sucesso
    if (email === 'teste@email.com' && senha === '123456') {
        tentativasFalhas = 0; // Reseta as falhas
        
        // 3. Controle de sessão (expiração)
        // Retorna o token informando que a sessão expira em 15 minutos
        return res.status(200).json({ 
            token: 'token-falso-12345',
            expiraEm: '15 minutos'
        });
    }
    
    // Login falhou (senha errada)
    tentativasFalhas++;
    
    if (tentativasFalhas >= 3) {
        contaBloqueada = true;
        return res.status(423).json({ erro: 'Conta bloqueada por excesso de tentativas.' });
    }

    return res.status(401).json({ erro: 'Email ou senha incorretos. Tentativa ' + tentativasFalhas + ' de 3.' });
});

// 4. Recuperação de senha
app.post('/recuperar-senha', (req, res) => {
    const { email } = req.body;
    
    if (email === 'teste@email.com') {
        return res.status(200).json({ mensagem: 'Link de recuperação enviado para o email.' });
    }
    return res.status(404).json({ erro: 'Email não encontrado.' });
});

app.listen(3000, () => {
    console.log('API Avançada rodando na porta 3000!');
});