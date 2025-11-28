// Carregar dados do usuário ao abrir a página
document.addEventListener('DOMContentLoaded', function() {
  carregarDadosUsuario();
});

// Função para carregar e exibir dados do usuário
function carregarDadosUsuario() {
  const usuarioJSON = localStorage.getItem('usuario');
  
  if (!usuarioJSON) {
    // Se não houver dados salvos, redirecionar para login
    window.location.href = '/login.html';
    return;
  }

  try {
    const usuario = JSON.parse(usuarioJSON);
    
    // Preencher os campos com dados do usuário
    document.getElementById('userName').textContent = usuario.nome || 'Não informado';
    document.getElementById('userEmail').textContent = usuario.email || 'Não informado';
    document.getElementById('userId').textContent = usuario.id || 'Não informado';
  } catch (erro) {
    console.error('Erro ao carregar dados do usuário:', erro);
    window.location.href = '/login.html';
  }
}

// Função para fazer logout
function logout() {
  if (confirm('Tem certeza que deseja sair?')) {
    localStorage.removeItem('usuario');
    window.location.href = '/login.html';
  }
}

// Função para editar perfil (placeholder)
function editarPerfil() {
  alert('Funcionalidade de editar perfil em desenvolvimento!');
}

// Função para alterar senha (placeholder)
function alterarSenha() {
  alert('Funcionalidade de alterar senha em desenvolvimento!');
}
