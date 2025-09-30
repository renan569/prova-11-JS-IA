// Seletores principais
const formulario = document.getElementById("formulario");
const listaUsuarios = document.getElementById("listaUsuarios");
const limparListaBtn = document.getElementById("limparLista");

// Evento de envio do formulário
formulario.addEventListener("submit", function(e) {
  e.preventDefault(); // impede recarregamento da página

  // Pegando valores dos campos
  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const dataNascimento = document.getElementById("dataNascimento").value;
  const email = document.getElementById("email").value.trim();

  // Validação simples
  if (!usuario || !senha || !telefone || !dataNascimento || !email) {
    console.error("Todos os campos devem ser preenchidos!");
    alert("Preencha todos os campos!");
    return;
  }

  // Criando elemento dinamicamente
  const li = document.createElement("li");
  li.textContent = `Usuário: ${usuario} | Telefone: ${telefone} | Data Nasc: ${dataNascimento} | Email: ${email}`;

  // Adicionando na lista
  listaUsuarios.appendChild(li);

  // Resetando formulário
  formulario.reset();
});

// Evento do botão "Limpar Lista"
limparListaBtn.addEventListener("click", function() {
  listaUsuarios.innerHTML = ""; // limpa todos os itens
});
