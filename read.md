# Atividade em Grupo: Testes de Login

## 1. Tecnologias
* **Backend:** Node.js, Express, Cors
* **Frontend:** HTML5, CSS3, JavaScript
* **Automação Web:** Cypress
* **Automação API:** Jest, Supertest

## 2. Cenários Automatizados
* **Web (Cypress):** Login com credenciais válidas e validação de erro (senha inválida).
* **API (Jest):** Controle de sessão (expiração), bloqueio de SQL Injection, envio de link de recuperação e bloqueio de conta após 3 erros.

## 3. Como Executar o Ambiente

**Backend (API)**
Abra o terminal na pasta do servidor e rode:
```bash
npm install
node server.js

**Frontend (Web)**
Abra o terminal na pasta onde está o arquivo `index.html` e rode:
```bash
npx http-server -p 8080