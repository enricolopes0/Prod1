# Login e Cadastro com Node.js e MongoDB

Uma aplicação completa de autenticação com login e cadastro de usuários integrada com MongoDB. Interface limpa com HTML puro, CSS e JavaScript vanilla.

## 📋 Requisitos

- Node.js (v14 ou superior)
- MongoDB instalado e rodando localmente OU MongoDB Atlas (nuvem)
- npm ou yarn

## 🚀 Como Usar

### 1. Instalar Dependências

```bash
npm install
```

Isso vai instalar todas as dependências necessárias:
- **express**: Framework web
- **mongoose**: ODM para MongoDB
- **bcryptjs**: Criptografia de senhas
- **dotenv**: Gerenciamento de variáveis de ambiente
- **cors**: Controle de CORS
- **nodemon**: Reiniciar servidor automaticamente em desenvolvimento

### 2. Configurar MongoDB

**Opção A - MongoDB Local:**
1. Baixe o MongoDB em: https://www.mongodb.com/try/download/community
2. Instale normalmente
3. Inicie o serviço MongoDB

**Opção B - MongoDB Atlas (Nuvem - Recomendado):**
1. Acesse: https://www.mongodb.com/cloud/atlas
2. Crie uma conta gratuita
3. Crie um novo cluster
4. Copie a string de conexão
5. Atualize o `.env` com a URL do seu cluster

### 3. Configurar Arquivo .env

O arquivo `.env` já está configurado com valores padrão:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/login-app
JWT_SECRET=sua_chave_secreta_aqui
NODE_ENV=development
```

Se estiver usando MongoDB Atlas, altere apenas o `MONGODB_URI`.

### 4. Iniciar a Aplicação

**Modo desenvolvimento (com auto-reload):**
```bash
npm run dev
```

**Modo produção:**
```bash
npm start
```

O servidor vai estar disponível em: **http://localhost:3000**

## 📁 Estrutura do Projeto

```
├── public/
│   ├── css/
│   │   └── style.css          # Estilos da aplicação
│   ├── js/
│   │   ├── script.js          # Scripts dos formulários
│   │   └── dashboard.js       # Scripts do dashboard
│   ├── index.html             # Página principal (login + cadastro em abas)
│   ├── login.html             # Página de login separada
│   ├── register.html          # Página de cadastro separada
│   └── dashboard.html         # Página do usuário logado
├── src/
│   ├── models/
│   │   └── Usuario.js         # Schema do MongoDB
│   ├── routes/
│   │   └── auth.js            # Rotas de autenticação
│   └── server.js              # Arquivo principal do servidor
├── .env                        # Variáveis de ambiente
├── .gitignore                 # Arquivos a ignorar no git
├── package.json               # Dependências do projeto
├── README.md                  # Este arquivo
└── INSTALACAO.md              # Guia detalhado de instalação
```

## 🔧 Funcionalidades

✅ **Cadastro de Usuários**
- Validação de email (não permite duplicatas)
- Validação de senhas (mínimo 6 caracteres)
- Confirmação de senha
- Criptografia de senha com bcryptjs

✅ **Login**
- Autenticação com email e senha
- Validação segura com bcryptjs
- Mensagens de erro/sucesso claras
- Armazenamento de dados do usuário no localStorage

✅ **Dashboard do Usuário**
- Exibição de informações do usuário logado
- Botão de logout
- Interface limpa e responsiva

✅ **Interface Amigável**
- Design responsivo (funciona em mobile e desktop)
- Alternância entre abas de login e cadastro
- HTML/CSS/JavaScript puro (sem frameworks pesados)
- Mensagens de feedback ao usuário
- Validações em tempo real no frontend e backend

## 📝 Endpoints da API

### POST `/auth/cadastro`
Criar novo usuário
```json
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "senha": "senha123",
  "senhaConfirm": "senha123"
}
```

**Resposta de Sucesso (201):**
```json
{
  "sucesso": true,
  "mensagem": "Usuário cadastrado com sucesso!"
}
```

### POST `/auth/login`
Fazer login
```json
{
  "email": "joao@email.com",
  "senha": "senha123"
}
```

**Resposta de Sucesso (200):**
```json
{
  "sucesso": true,
  "mensagem": "Login realizado com sucesso!",
  "usuario": {
    "id": "...",
    "nome": "João Silva",
    "email": "joao@email.com"
  }
}
```

## 💾 Banco de Dados

A aplicação usa MongoDB com a seguinte estrutura de usuário:

```javascript
{
  _id: ObjectId,
  nome: String (obrigatório),
  email: String (obrigatório, único),
  senha: String (obrigatório, criptografada),
  dataCriacao: Date (automático)
}
```

## 🔒 Segurança

- Senhas são criptografadas com bcryptjs (10 salts)
- Validação de email com regex
- Proteção contra duplicação de emails
- Arquivo .env protege variáveis sensíveis
- CORS habilitado para requisições seguras

## 📱 Fluxo de Uso

1. **Acesse http://localhost:3000**
2. **Na página inicial:**
   - Alterne entre abas "Login" e "Cadastro"
   - Ou acesse `/login.html` ou `/register.html` diretamente
3. **Para cadastro:**
   - Preencha nome, email, senha e confirmação de senha
   - Clique em "Cadastrar"
   - Será redirecionado para login após sucesso
4. **Para login:**
   - Preencha email e senha
   - Clique em "Entrar"
   - Será redirecionado para o dashboard após sucesso
5. **No dashboard:**
   - Veja suas informações de perfil
   - Clique em "Sair da Conta" para fazer logout

## 🚀 Próximas Melhorias

- [ ] Implementar JWT tokens para sessão mais segura
- [ ] Funcionalidade de "Esqueci a senha"
- [ ] Email de verificação na criação de conta
- [ ] Editar perfil do usuário
- [ ] Alterar senha
- [ ] Histórico de atividades
- [ ] Autenticação com Google/Facebook

## ⚠️ Importante

**Para conectar o MongoDB:**

1. Se estiver usando MongoDB local:
   - Certifique-se que o MongoDB está rodando (`mongod`)
   - A conexão padrão é `mongodb://localhost:27017/login-app`

2. Se quiser usar MongoDB Atlas (nuvem):
   - Crie uma conta em https://www.mongodb.com/cloud/atlas
   - Crie um cluster
   - Copie a URL de conexão
   - Atualize o `.env` com a URL do seu cluster
   - Exemplo: `mongodb+srv://usuario:senha@cluster.mongodb.net/login-app`

## 📞 Troubleshooting

Se tiver problemas:

1. **"npm: comando não encontrado"**
   - Instale Node.js de https://nodejs.org/
   - Reinicie o computador após instalação

2. **"Erro de conexão MongoDB"**
   - Verifique se o MongoDB está rodando
   - Verifique as variáveis do `.env`
   - Teste a conexão com MongoDB Compass

3. **"Porta 3000 já está em uso"**
   - Mude a porta no `.env`: `PORT=3001`

4. **"Módulos não encontrados"**
   - Delete a pasta `node_modules`
   - Execute `npm install` novamente

## 📚 Documentação Adicional

- Veja `INSTALACAO.md` para um guia passo a passo mais detalhado
- Veja `RESUMO_PROJETO.md` para um resumo do projeto

---

**Desenvolvido com ❤️ usando Node.js + MongoDB + HTML5**
