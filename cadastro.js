const cadastroForm = document.getElementById("cadastroForm");
const mensagemCadastro = document.getElementById("mensagemCadastro");

function obterUsuarios() {
  try {
    const salvos = localStorage.getItem("usuariosCadastrados");
    const parsed = salvos ? JSON.parse(salvos) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (erro) {
    console.warn("Erro ao ler usuariosCadastrados do localStorage:", erro);
    return [];
  }
}

function exibirMensagem(texto, tipo = "erro") {
  if (!mensagemCadastro) return;
  mensagemCadastro.style.color = tipo === "sucesso" ? "#16a34a" : "#dc2626";
  mensagemCadastro.textContent = texto;
}

if (cadastroForm) {
  cadastroForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const inputUsuario = document.getElementById("novoUsuario");
    const inputSenha = document.getElementById("novaSenha");
    const inputConfirmar = document.getElementById("confirmarSenha");
    const botaoSubmit = cadastroForm.querySelector('button[type="submit"]');

    if (!inputUsuario || !inputSenha || !inputConfirmar) {
      exibirMensagem("Campos do formulário não encontrados.", "erro");
      return;
    }

    const usuario = inputUsuario.value.trim();
    const senha = inputSenha.value;
    const confirmarSenha = inputConfirmar.value;

    if (usuario.length < 3) {
      exibirMensagem("O usuário deve ter pelo menos 3 caracteres.", "erro");
      inputUsuario.focus();
      return;
    }

    if (/\s/.test(usuario)) {
      exibirMensagem("O usuário não pode conter espaços.", "erro");
      inputUsuario.focus();
      return;
    }

    if (senha.length < 4) {
      exibirMensagem("A senha deve ter pelo menos 4 caracteres.", "erro");
      inputSenha.focus();
      return;
    }

    if (senha !== confirmarSenha) {
      exibirMensagem("As senhas não coincidem.", "erro");
      inputConfirmar.focus();
      return;
    }

    const usuarios = obterUsuarios();
    const jaExiste =
      usuario.toLowerCase() === "admin" ||
      usuarios.some(
        (item) =>
          typeof item?.usuario === "string" &&
          item.usuario.toLowerCase() === usuario.toLowerCase()
      );

    if (jaExiste) {
      exibirMensagem("Esse usuário já está em uso.", "erro");
      inputUsuario.focus();
      return;
    }

    usuarios.push({ usuario, senha });
    localStorage.setItem("usuariosCadastrados", JSON.stringify(usuarios));

    if (botaoSubmit) {
      botaoSubmit.disabled = true;
    }

    exibirMensagem("Cadastro realizado! Redirecionando para o login...", "sucesso");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  });
}