const conectar = document.getElementById("conectar");
const desconectar = document.getElementById("desconectar");
const terminal = document.getElementById("terminal");
const status = document.getElementById("status");

let temporizador;
let cronometro;
let monitorLinha;

let segundos = 0;
let velocidade = 0;
let conectado = false;

function escrever(mensagem) {
  terminal.textContent += mensagem + "\n";
  terminal.scrollTop = terminal.scrollHeight;
}

let falhasConsecutivas = 0;

function sortearConexao() {
  if (falhasConsecutivas >= 2) {
    falhasConsecutivas = 0;
    return "SUCESSO";
  }

  const sorteio = Math.random() * 100;

  if (sorteio < 10) {
    falhasConsecutivas++;
    return "OCUPADO";
  }

  if (sorteio < 17) {
    falhasConsecutivas++;
    return "SEM_RESPOSTA";
  }

  if (sorteio < 20) {
    falhasConsecutivas++;
    return "AUTENTICACAO";
  }

  falhasConsecutivas = 0;

  return "SUCESSO";
}

function formatarTempo(tempo) {
  const horas = Math.floor(tempo / 3600);
  const minutos = Math.floor((tempo % 3600) / 60);
  const seg = tempo % 60;

  return (
    String(horas).padStart(2, "0") +
    ":" +
    String(minutos).padStart(2, "0") +
    ":" +
    String(seg).padStart(2, "0")
  );
}

function atualizarStatus() {
  status.textContent =
    "Conectado | " + velocidade + " bps | " + formatarTempo(segundos);
}

function iniciarCronometro() {
  segundos = 0;

  atualizarStatus();

  cronometro = setInterval(function () {
    segundos++;
    atualizarStatus();
  }, 1000);
}

function encerrarConexao(mensagem) {
  V15Conta.encerrar();
  clearInterval(temporizador);
  clearInterval(cronometro);
  clearInterval(monitorLinha);

  pararModem();

  escrever(mensagem);

  if (conectado) {
    escrever("Duração: " + formatarTempo(segundos));
  }

  conectado = false;
  V15Navigator.desconectar();

  status.textContent = "Desconectado";

  conectar.disabled = false;
  desconectar.disabled = true;
}

function monitorarLinha() {
  monitorLinha = setInterval(function () {
    // 2% de chance de queda a cada 60 segundos
    if (Math.random() < 0.02) {
      escrever("WARNING: LINE QUALITY LOW");

      encerrarConexao("NO CARRIER - Conexão perdida.");
    }
  }, 60000);
}

conectar.addEventListener("click", function () {
  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value;
  const telefone = document.getElementById("telefone").value;

  velocidade = document.getElementById("modem").value;

  if (usuario === "" || senha === "") {
    terminal.textContent = "Informe seu usuário e senha.";
    return;
  }

  conectar.disabled = true;
  desconectar.disabled = false;

  terminal.textContent = "";
  status.textContent = "Conectando...";

  const resultado = sortearConexao();

  tocarModem();

  const mensagens = ["ATZ", "OK", "ATDT " + telefone, "Discando..."];

  if (resultado === "OCUPADO") {
    mensagens.push("BUSY", "Linha telefônica ocupada.");
  } else if (resultado === "SEM_RESPOSTA") {
    mensagens.push(
      "Aguardando resposta...",
      "NO ANSWER",
      "O servidor não respondeu.",
    );
  } else {
    mensagens.push(
      "Modem remoto encontrado.",
      "Negociando velocidade...",
      "CONNECT " + velocidade,
      "Autenticando usuário " + usuario + "...",
    );

    if (resultado === "AUTENTICACAO") {
      mensagens.push("ERROR 691", "Falha de autenticação.");
    } else {
      mensagens.push("Autenticação concluída.", "Bem-vindo à V15 Internet!");
    }
  }

  let i = 0;

  temporizador = setInterval(function () {
    escrever(mensagens[i]);

    i++;

    if (i === mensagens.length) {
      clearInterval(temporizador);

      pararModem();

      if (resultado === "SUCESSO") {
        conectado = true;

        iniciarCronometro();
        monitorarLinha();

        V15Conta.iniciar(velocidade);
        V15Navigator.conectar(velocidade);
      } else {
        encerrarConexao("Tente novamente.");
      }
    }
  }, 900);
});

desconectar.addEventListener("click", function () {
  escrever("ATH");
  encerrarConexao("NO CARRIER");
});

document.getElementById("somModem").addEventListener("change", function () {
  if (!this.checked) {
    pararModem();
  }
});
