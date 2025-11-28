# 📤 GUIA: FAZER COMMIT PARA O GITHUB

## ✅ Pré-requisitos

- ✓ Git instalado (https://git-scm.com/download/win)
- ✓ Conta no GitHub (https://github.com)
- ✓ Seu repositório criado: https://github.com/enricolopes0/Prod1.git

---

## 🚀 Passo a Passo para Fazer Commit

### Passo 1: Configurar Git (primeira vez)

Abra o **PowerShell** ou **Prompt de Comando** e execute:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu_email@gmail.com"
```

Exemplo:
```bash
git config --global user.name "Enrico Lopes"
git config --global user.email "enricolopes@gmail.com"
```

### Passo 2: Inicializar Repositório Local

Na pasta do projeto (`C:\Users\AlunosTI\Documents\123`), execute:

```bash
git init
```

Você vai ver:
```
Initialized empty Git repository in C:\Users\AlunosTI\Documents\123\.git
```

### Passo 3: Adicionar Arquivo Remoto

```bash
git remote add origin https://github.com/enricolopes0/Prod1.git
```

### Passo 4: Adicionar Todos os Arquivos

```bash
git add .
```

Isto adiciona todos os arquivos do projeto.

### Passo 5: Fazer o Commit

```bash
git commit -m "Initial commit: Projeto de Login e Cadastro com MongoDB"
```

Você vai ver algo assim:
```
[main (root-commit) abc1234] Initial commit: Projeto de Login e Cadastro com MongoDB
 20 files changed, 1000 insertions(+)
 create mode 100644 package.json
 create mode 100644 src/server.js
 ...
```

### Passo 6: Fazer Push para o GitHub

```bash
git branch -M main
git push -u origin main
```

Na primeira vez, o Git pode pedir suas credenciais do GitHub. Digite seu usuário e senha (ou token).

### ✅ Pronto!

Seu projeto foi enviado para o GitHub! 🎉

Acesse: https://github.com/enricolopes0/Prod1

---

## 📋 Resumo dos Comandos

```bash
# Configurar (só precisa fazer uma vez)
git config --global user.name "Seu Nome"
git config --global user.email "seu_email@gmail.com"

# Inicializar repositório
git init

# Adicionar remoto
git remote add origin https://github.com/enricolopes0/Prod1.git

# Adicionar arquivos
git add .

# Fazer commit
git commit -m "Initial commit: Projeto de Login e Cadastro com MongoDB"

# Enviar para GitHub
git branch -M main
git push -u origin main
```

---

## 🆘 Se tiver Erro de Autenticação

Se o GitHub pedir autenticação, você tem 2 opções:

### Opção 1: Token de Acesso (Recomendado)

1. Acesse: https://github.com/settings/tokens
2. Clique em **Generate new token**
3. Copie o token gerado
4. Quando Git pedir senha, cole o token no lugar da senha

### Opção 2: SSH (Mais Seguro)

1. Gere uma chave SSH:
```bash
ssh-keygen -t rsa -b 4096 -C "seu_email@gmail.com"
```

2. Copie a chave pública:
```bash
cat ~/.ssh/id_rsa.pub
```

3. Adicione em: https://github.com/settings/keys

4. Use URL SSH ao invés de HTTPS:
```bash
git remote add origin git@github.com:enricolopes0/Prod1.git
```

---

## 📝 Commits Futuros

Depois do primeiro commit, para próximas alterações:

```bash
# Ver o que mudou
git status

# Adicionar changes
git add .

# Commit
git commit -m "Descrição da alteração"

# Push para GitHub
git push origin main
```

---

## ✅ Checklist

- [ ] Git instalado
- [ ] Configurou nome e email do Git
- [ ] Inicializou repositório (`git init`)
- [ ] Adicionou repositório remoto
- [ ] Fez commit (`git commit`)
- [ ] Fez push para GitHub (`git push`)
- [ ] Projeto aparece no GitHub

---

**Pronto para fazer o commit! 🚀**

Se tiver dúvidas, me avisa!
