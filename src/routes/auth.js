const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// POST - Cadastrar novo usuário
router.post('/cadastro', async (req, res) => {
  try {
    const { nome, email, senha, senhaConfirm } = req.body;

    // Validações
    if (!nome || !email || !senha) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Por favor, preencha todos os campos!'
      });
    }

    if (senha !== senhaConfirm) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'As senhas não coincidem!'
      });
    }

    // Verificar se email já existe
    const usuarioExistente = await Usuario.findOne({ email: email });
    if (usuarioExistente) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Email já cadastrado!'
      });
    }

    // Criar novo usuário
    const novoUsuario = await Usuario.create({
      nome: nome,
      email: email,
      senha: senha
    });

    return res.status(201).json({
      sucesso: true,
      mensagem: 'Usuário cadastrado com sucesso!'
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao cadastrar usuário: ' + error.message
    });
  }
});

// POST - Login de usuário
router.post('/login', async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Por favor, informe email e senha!'
      });
    }

    // Buscar usuário com senha (select: false normalmente oculta)
    const usuario = await Usuario.findOne({ email: email }).select('+senha');

    if (!usuario) {
      return res.status(401).json({
        sucesso: false,
        mensagem: 'Email ou senha incorretos!'
      });
    }

    // Verificar senha
    const senhaValida = await usuario.compararSenha(senha);

    if (!senhaValida) {
      return res.status(401).json({
        sucesso: false,
        mensagem: 'Email ou senha incorretos!'
      });
    }

    // Login bem-sucedido
    return res.status(200).json({
      sucesso: true,
      mensagem: 'Login realizado com sucesso!',
      usuario: {
        id: usuario._id,
        nome: usuario.nome,
        email: usuario.email
      }
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao fazer login: ' + error.message
    });
  }
});

module.exports = router;
