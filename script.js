let linkCompleto = "";

function criarLink(numero, mensagem) {
  let numeroCompleto = "55" + numero;

  let link = `https://wa.me/${numeroCompleto}?text=${mensagem}`;

  return link;
}

function gerarLink() {
  let numeroDigitado = document.getElementById("numero").value;
  let mensagemDigitada = document.getElementById("mensagem").value;

  linkCompleto = criarLink(numeroDigitado, mensagemDigitada);

  document.getElementById("linkGerado").textContent = linkCompleto;
  document.getElementById("resultado").classList.add("mostrar");
  document.getElementById("mensagemSucesso").textContent = "";
}

function copiarLink() {
  navigator.clipboard.writeText(linkCompleto);

  alert("✅ Link copiado!");
}
