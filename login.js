const loginForm = document.getElementById("loginForm");
const mensagemErro = document.getElementById("mensagemErro");

const USUARIO_PADRAO = "admin";
const SENHA_PADRAO = "1234";

function autenticarUsuario(usuarioDigitado, senhaDigitada) {
  if (usuarioDigitado === USUARIO_PADRAO && senhaDigitada === SENHA_PADRAO) {
    return true;
  }

  const salvos = localStorage.getItem("usuariosCadastrados");
  const usuarios = salvos ? JSON.parse(salvos) : [];

  return usuarios.some(
    (u) => u.usuario === usuarioDigitado && u.senha === senhaDigitada
  );
}

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value;

  if (autenticarUsuario(usuario, senha)) {
    mensagemErro.textContent = "";
    sessionStorage.setItem("usuarioLogado", usuario);
    window.location.href = "dashboard.html";
  } else {
    mensagemErro.textContent = "Usuário ou senha inválidos.";
  }
});