<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Instruções para o Projeto de Login e Cadastro

## Visão Geral
Este é um projeto de autenticação de usuários com Node.js, Express e MongoDB.

## Stack Tecnológico
- **Backend**: Node.js com Express.js
- **Database**: MongoDB com Mongoose ODM
- **Frontend**: EJS templates com HTML/CSS/JavaScript vanilla
- **Autenticação**: bcryptjs para criptografia de senhas

## Estrutura do Projeto
- `/src/server.js` - Arquivo principal da aplicação
- `/src/models/Usuario.js` - Schema do MongoDB
- `/src/routes/auth.js` - Rotas de autenticação (cadastro e login)
- `/public/views/` - Templates EJS
- `/public/css/style.css` - Estilos da aplicação
- `/public/js/script.js` - Scripts do frontend

## Padrões e Convenções
- Use async/await para operações assíncronas
- Sempre valide entrada do usuário no backend
- Use try/catch para tratamento de erros
- Nomes de funções e variáveis em camelCase
- Comentários em português

## Próximas Funcionalidades Recomendadas
- Implementar JWT tokens para sessões persistentes
- Adicionar middleware de autenticação
- Criar página de dashboard do usuário
- Implementar logout
- Adicionar funcionalidade de "Esqueci a Senha"
- Email de verificação

## Como Contribuir
1. Instale as dependências com `npm install`
2. Configure o MongoDB localmente ou no Atlas
3. Execute com `npm run dev` para modo desenvolvimento
4. Faça suas alterações
5. Teste bem antes de fazer commit
