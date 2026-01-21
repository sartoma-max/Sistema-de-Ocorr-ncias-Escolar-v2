const URL = "https://script.google.com/macros/s/AKfycbwHZV7t9c4aXtHGbzzaIG7I4oofo04whJBYC9qSalYcvgn6v4vKdTBYZn_gYw-XBaKe/exec";

function registrar() {
  const dados = {
    usuario: document.getElementById("usuario").value,
    aluno: document.getElementById("aluno").value,
    turma: document.getElementById("turma").value,
    tipo: document.getElementById("tipo").value,
    descricao: document.getElementById("descricao").value
  };

  fetch(URL, {
    method: "POST",
    body: JSON.stringify(dados)
  })
  .then(res => res.json())
  .then(() => {
    document.getElementById("msg").innerText =
      "Ocorrência registrada e PDF atualizado!";
  });
}

