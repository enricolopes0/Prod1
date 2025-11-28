// Alternar entre abas de Login e Cadastro
document.addEventListener('DOMContentLoaded', function() {
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  // Lógica para alternar abas
  if (loginBtn && registerBtn) {
    loginBtn.addEventListener('click', function() {
      loginBtn.classList.add('active');
      registerBtn.classList.remove('active');
      loginForm.classList.add('active');
      registerForm.classList.remove('active');
    });

    registerBtn.addEventListener('click', function() {
      registerBtn.classList.add('active');
      loginBtn.classList.remove('active');
      registerForm.classList.add('active');
      loginForm.classList.remove('active');
    });
  }

  // Validação e envio do formulário de cadastro
  if (registerForm) {
    registerForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const senha = document.getElementById('registerSenha').value;
      const senhaConfirm = document.getElementById('registerSenhaConfirm').value;

      if (senha !== senhaConfirm) {
        mostrarMensagem(registerForm, 'As senhas não coincidem!', 'error');
        return false;
      }

      if (senha.length < 6) {
        mostrarMensagem(registerForm, 'A senha deve ter no mínimo 6 caracteres!', 'error');
        return false;
      }

      // Coletar dados do formulário
      const formData = new FormData(registerForm);
      const dados = Object.fromEntries(formData);

      try {
        const response = await fetch('/auth/cadastro', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dados)
        });

        const resultado = await response.json();

        if (resultado.sucesso) {
          mostrarMensagem(registerForm, resultado.mensagem, 'success');
          registerForm.reset();
          // Redirecionar para login após 2 segundos
          setTimeout(() => {
            window.location.href = '/login.html';
          }, 2000);
        } else {
          mostrarMensagem(registerForm, resultado.mensagem, 'error');
        }
      } catch (erro) {
        mostrarMensagem(registerForm, 'Erro ao conectar com o servidor!', 'error');
        console.error('Erro:', erro);
      }
    });
  }

  // Validação e envio do formulário de login
  if (loginForm) {
    loginForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const email = document.getElementById('loginEmail').value;
      const senha = document.getElementById('loginSenha').value;

      if (!email || !senha) {
        mostrarMensagem(loginForm, 'Por favor, preencha todos os campos!', 'error');
        return false;
      }

      const dados = { email, senha };

      try {
        const response = await fetch('/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dados)
        });

        const resultado = await response.json();

        if (resultado.sucesso) {
          mostrarMensagem(loginForm, resultado.mensagem, 'success');
          loginForm.reset();
          // Salvar dados do usuário (opcional)
          localStorage.setItem('usuario', JSON.stringify(resultado.usuario));
          // Redirecionar para dashboard após 2 segundos
          setTimeout(() => {
            window.location.href = '/dashboard.html';
          }, 2000);
        } else {
          mostrarMensagem(loginForm, resultado.mensagem, 'error');
        }
      } catch (erro) {
        mostrarMensagem(loginForm, 'Erro ao conectar com o servidor!', 'error');
        console.error('Erro:', erro);
      }
    });
  }

  // Formulário de login em página separada
  const loginFormPage = document.getElementById('loginFormPage');
  if (loginFormPage) {
    loginFormPage.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const formData = new FormData(loginFormPage);
      const dados = Object.fromEntries(formData);

      try {
        const response = await fetch('/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dados)
        });

        const resultado = await response.json();

        if (resultado.sucesso) {
          const messageContainer = document.getElementById('messageContainer');
          messageContainer.innerHTML = `<div class="message success">${resultado.mensagem}</div>`;
          loginFormPage.reset();
          localStorage.setItem('usuario', JSON.stringify(resultado.usuario));
          setTimeout(() => {
            window.location.href = '/dashboard.html';
          }, 2000);
        } else {
          const messageContainer = document.getElementById('messageContainer');
          messageContainer.innerHTML = `<div class="message error">${resultado.mensagem}</div>`;
        }
      } catch (erro) {
        const messageContainer = document.getElementById('messageContainer');
        messageContainer.innerHTML = `<div class="message error">Erro ao conectar com o servidor!</div>`;
        console.error('Erro:', erro);
      }
    });
  }

  // Formulário de cadastro em página separada
  const registerFormPage = document.getElementById('registerFormPage');
  if (registerFormPage) {
    registerFormPage.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const senha = document.getElementById('senha').value;
      const senhaConfirm = document.getElementById('senhaConfirm').value;

      if (senha !== senhaConfirm) {
        const messageContainer = document.getElementById('messageContainer');
        messageContainer.innerHTML = `<div class="message error">As senhas não coincidem!</div>`;
        return false;
      }

      const formData = new FormData(registerFormPage);
      const dados = Object.fromEntries(formData);

      try {
        const response = await fetch('/auth/cadastro', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dados)
        });

        const resultado = await response.json();

        if (resultado.sucesso) {
          const messageContainer = document.getElementById('messageContainer');
          messageContainer.innerHTML = `<div class="message success">${resultado.mensagem}</div>`;
          registerFormPage.reset();
          setTimeout(() => {
            window.location.href = '/login.html';
          }, 2000);
        } else {
          const messageContainer = document.getElementById('messageContainer');
          messageContainer.innerHTML = `<div class="message error">${resultado.mensagem}</div>`;
        }
      } catch (erro) {
        const messageContainer = document.getElementById('messageContainer');
        messageContainer.innerHTML = `<div class="message error">Erro ao conectar com o servidor!</div>`;
        console.error('Erro:', erro);
      }
    });
  }
});

// Função auxiliar para mostrar mensagens
function mostrarMensagem(form, mensagem, tipo) {
  // Limpar mensagens anteriores
  const mensagensAntigas = form.querySelectorAll('.message');
  mensagensAntigas.forEach(msg => msg.remove());

  // Criar nova mensagem
  const div = document.createElement('div');
  div.className = `message ${tipo}`;
  div.textContent = mensagem;

  // Inserir no início do formulário
  form.insertBefore(div, form.firstChild);

  // Auto-remover após 5 segundos se for de sucesso
  if (tipo === 'success') {
    setTimeout(() => {
      div.remove();
    }, 5000);
  }
}
