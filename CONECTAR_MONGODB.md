# 🗄️ GUIA COMPLETO: CONECTAR MONGODB

## ✅ Opção 1: MongoDB Local (Mais Fácil para Começar)

### Passo 1: Baixar e Instalar MongoDB

1. Acesse: https://www.mongodb.com/try/download/community
2. Selecione:
   - **Version**: Última versão (ex: 7.0)
   - **OS**: Windows
   - **Package**: MSI
3. Clique em **Download**
4. Execute o instalador `.msi` (próximo → próximo → concluir)

### Passo 2: Iniciar o MongoDB

Abra o **PowerShell** ou **Prompt de Comando** e execute:

```bash
mongod
```

Você deve ver uma mensagem assim:
```
Waiting for connections on port 27017
```

**✅ Pronto! MongoDB está rodando localmente!**

### Passo 3: Verificar Conexão

No seu projeto, o arquivo `.env` já está correto:
```
MONGODB_URI=mongodb://localhost:27017/login-app
```

Agora é só executar:
```bash
npm run dev
```

---

## 🌐 Opção 2: MongoDB Atlas (Nuvem - Recomendado para Produção)

### Passo 1: Criar Conta no Atlas

1. Acesse: https://www.mongodb.com/cloud/atlas
2. Clique em **Sign Up** (ou Sign In se já tiver conta)
3. Preencha seus dados:
   - Email
   - Senha
   - Nome completo
4. Concorde com os termos e clique em **Create account**

### Passo 2: Criar um Cluster

1. Clique em **Create** (ou **Build a Cluster**)
2. Escolha:
   - **Provider**: AWS (padrão)
   - **Region**: us-east-1 (padrão - mais rápido)
   - **Tier**: M0 (grátis! 🎉)
3. Clique em **Create Cluster**
4. **Aguarde 5-10 minutos** enquanto o cluster é criado

### Passo 3: Criar Usuário do Banco de Dados

1. No painel do Atlas, clique em **Database Access** (menu esquerdo)
2. Clique em **+ Add New Database User**
3. Preencha:
   - **Username**: seu_usuario (ex: admin)
   - **Password**: sua_senha_forte
   - **Built-in Role**: Atlas admin
4. Clique em **Add User**

### Passo 4: Configurar IP Whitelist

1. Clique em **Network Access** (menu esquerdo)
2. Clique em **+ Add IP Address**
3. Selecione **Allow access from anywhere** (ou coloque seu IP)
4. Clique em **Confirm**

### Passo 5: Obter String de Conexão

1. Clique em **Clusters** (menu esquerdo)
2. No seu cluster, clique em **Connect**
3. Selecione **Drivers**
4. Copie a string de conexão (parecida com isso):
```
mongodb+srv://usuario:senha@cluster.mongodb.net/login-app?retryWrites=true&w=majority
```

### Passo 6: Atualizar Arquivo `.env`

1. Abra o arquivo `.env` na raiz do projeto
2. Altere a linha:
```
MONGODB_URI=mongodb+srv://seu_usuario:sua_senha@seu_cluster.mongodb.net/login-app
```

Exemplo completo:
```
MONGODB_URI=mongodb+srv://admin:minhasenha123@cluster0.mongodb.net/login-app
PORT=3000
JWT_SECRET=sua_chave_secreta_aqui
NODE_ENV=development
```

### Passo 7: Executar o Projeto

```bash
npm run dev
```

Você deve ver:
```
✓ Conectado ao MongoDB com sucesso!
✓ Servidor rodando na porta 3000
✓ Acesse http://localhost:3000
```

---

## 🔍 Como Verificar se Está Conectado

### Verificação 1: Console do Servidor

Se ver esta mensagem, tudo está OK:
```
✓ Conectado ao MongoDB com sucesso!
```

### Verificação 2: Testar Cadastro

1. Acesse http://localhost:3000
2. Cadastre um usuário:
   - Nome: João Silva
   - Email: joao@teste.com
   - Senha: senha123
   - Confirme: senha123
3. Clique em **Cadastrar**

Se ver "Usuário cadastrado com sucesso!" ✅ está funcionando!

### Verificação 3: Visualizar Dados no MongoDB

**Se estiver usando MongoDB Local:**
1. Baixe MongoDB Compass: https://www.mongodb.com/products/compass
2. Abra e conecte em: `mongodb://localhost:27017`
3. Procure pelo banco `login-app`
4. Veja a coleção `usuarios`

**Se estiver usando MongoDB Atlas:**
1. No painel do Atlas, clique em **Clusters**
2. Clique em **Collections**
3. Procure pelo banco `login-app`
4. Veja a coleção `usuarios`

---

## 🆘 PROBLEMAS E SOLUÇÕES

### ❌ "Erro: MongooseError: Cannot connect to MongoDB"

**Solução:**
```
1. Verifique se MongoDB está rodando
   - Para local: execute `mongod` no terminal
   
2. Verifique a string de conexão no `.env`
   - Não deve ter espaços ou caracteres especiais não codificados
   
3. Verifique o banco de dados existe
   - MongoDB cria automaticamente, não precisa criar
```

### ❌ "ECONNREFUSED: Connection refused"

**Solução:**
```
1. Para MongoDB Local:
   - Abra novo terminal
   - Execute: mongod
   - Aguarde a mensagem "Waiting for connections"
   
2. Para MongoDB Atlas:
   - Verifique o IP está na whitelist
   - Verifique username e password estão corretos
```

### ❌ "Error: connect ENOTFOUND cluster0.mongodb.net"

**Solução:**
```
1. Verifique sua internet
2. Verifique a URL não tem erros de digitação
3. Aguarde se o cluster ainda está criando
4. Tente novamente em 1 minuto
```

### ❌ "E11000: duplicate key error"

**Solução:**
```
Significa que o email já existe no banco.
Cadastre com um email diferente!
```

---

## 📊 Comparação: Local vs Atlas

| Aspecto | MongoDB Local | MongoDB Atlas |
|---------|---------------|---------------|
| **Instalação** | 5 minutos | 15-20 minutos |
| **Custo** | Grátis | Grátis (até limite) |
| **Setup** | Simples | Mais passo a passo |
| **Backup** | Manual | Automático |
| **Acesso Remoto** | Não | Sim |
| **Para Desenvolvimento** | ✅ Recomendado | ✅ Bom também |
| **Para Produção** | ❌ Não | ✅ Recomendado |

---

## 🚀 Resumo Rápido

### MongoDB Local (3 passos):
```bash
1. Instale MongoDB (download + instalador)
2. Execute: mongod
3. Execute: npm run dev
```

### MongoDB Atlas (5 passos):
```bash
1. Crie conta em atlas.mongodb.com
2. Crie cluster (M0 grátis)
3. Crie usuário de banco de dados
4. Configure IP whitelist
5. Copie URL e atualize .env
```

---

## 💡 DICA IMPORTANTE

**Recomendo para começar:**
- Use **MongoDB Local** para desenvolvimento rápido
- Use **MongoDB Atlas** quando quiser compartilhar o banco ou colocar em produção

---

## ✅ Checklist Final

- [ ] MongoDB instalado e rodando (ou Atlas configurado)
- [ ] Arquivo `.env` atualizado com URL correta
- [ ] `npm install` executado
- [ ] `npm run dev` funcionando sem erros
- [ ] Página carrega em http://localhost:3000
- [ ] Consegue cadastrar um usuário
- [ ] Dados aparecem no banco de dados

---

**Parabéns! Você conectou no MongoDB! 🎉**

Agora pode:
✅ Cadastrar usuários  
✅ Fazer login  
✅ Ver dados no banco  
✅ Usar em produção (com Atlas)  

