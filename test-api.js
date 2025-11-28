// Script de teste para validar a API
// Use este arquivo para testar os endpoints antes de usar a aplicação

const testData = {
  cadastro: {
    nome: "João Silva",
    email: "joao@teste.com",
    senha: "senha123",
    senhaConfirm: "senha123"
  },
  login: {
    email: "joao@teste.com",
    senha: "senha123"
  }
};

console.log("=".repeat(50));
console.log("🧪 TESTES DA API DE AUTENTICAÇÃO");
console.log("=".repeat(50));

console.log("\n📝 Para testar a API, você pode:");
console.log("\n1. Usar a interface visual em http://localhost:3000");
console.log("2. Usar o Postman ou Insomnia");
console.log("3. Fazer requisições cURL no terminal");

console.log("\n" + "=".repeat(50));
console.log("📤 EXEMPLOS DE REQUISIÇÕES:");
console.log("=".repeat(50));

console.log("\n🔐 CADASTRO (POST):");
console.log("URL: http://localhost:3000/auth/cadastro");
console.log("Body (JSON):");
console.log(JSON.stringify(testData.cadastro, null, 2));

console.log("\n\n🔓 LOGIN (POST):");
console.log("URL: http://localhost:3000/auth/login");
console.log("Body (JSON):");
console.log(JSON.stringify(testData.login, null, 2));

console.log("\n" + "=".repeat(50));
console.log("💻 EXEMPLO COM CURL:");
console.log("=".repeat(50));

console.log("\nCadastro:");
console.log(`curl -X POST http://localhost:3000/auth/cadastro \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(testData.cadastro)}'`);

console.log("\n\nLogin:");
console.log(`curl -X POST http://localhost:3000/auth/login \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(testData.login)}'`);

console.log("\n" + "=".repeat(50));
console.log("\n✅ Tudo pronto para testar!");
