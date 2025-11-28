# 🚀 INSTRUÇÕES DE INSTALAÇÃO E EXECUÇÃO

## ⚠️ IMPORTANTE: Instalar Node.js e npm

Se você vê esta mensagem, é porque npm não está instalado no seu computador.

### Passo 1: Instalar Node.js

1. Acesse: https://nodejs.org/
2. Baixe a versão **LTS (Recommended for most users)**
3. Execute o instalador e siga os passos padrão
4. **Reinicie o computador** após a instalação

### Passo 2: Verificar Instalação

Abra o PowerShell ou Prompt de Comando e digite:

```bash
node --version
npm --version
```

Se ambos mostrarem versões, você está pronto!

## ✅ Agora você pode instalar as dependências

### Passo 3: Instalar Dependências do Projeto

No terminal (PowerShell ou CMD), na pasta do projeto, digite:

```bash
npm install
```

Isso vai baixar e instalar todas as bibliotecas necessárias.

### Passo 4: Configurar MongoDB

**Opção A - MongoDB Local:**
1. Baixe o MongoDB em: https://www.mongodb.com/try/download/community
2. Instale normalmente
3. Inicie o serviço MongoDB

**Opção B - MongoDB Atlas (Nuvem - Recomendado):**
1. Acesse: https://www.mongodb.com/cloud/atlas
2. Crie uma conta gratuita
3. Crie um novo cluster
4. Copie a string de conexão
5. No arquivo `.env`, substitua:
```
MONGODB_URI=sua_string_de_conexao_aqui
```

### Passo 5: Iniciar o Servidor

No terminal, na pasta do projeto:

```bash
npm run dev
```

O servidor deve iniciar e mostrar:
```
✓ Conectado ao MongoDB com sucesso!
✓ Servidor rodando na porta 3000
✓ Acesse http://localhost:3000
```

### Passo 6: Acessar a Aplicação

Abra seu navegador e acesse: **http://localhost:3000**

## 🎉 Pronto!

Agora você pode:
- Cadastrar novos usuários
- Fazer login
- Os dados serão salvos no MongoDB

## 📞 Se tiver problema:

1. **Erro de conexão MongoDB?**
   - Verifique se o MongoDB está rodando
   - Verifique a string de conexão no `.env`

2. **Porta 3000 já está em uso?**
   - Mude a porta no `.env`: `PORT=3001`

3. **Módulos não encontrados?**
   - Delete a pasta `node_modules` e a pasta `%AppData%\npm-cache`
   - Execute `npm install` novamente

---

**Desenvolvido com ❤️**
