
const V15Chat = (() => {

    let apelido = "";
    let salaAtual = "";
    let participantes = [];
    let temporizador;
    let resposta;

    const salas = {

        "Geral": {
            usuarios: ["Beto97", "AnaWeb", "CyberBoy", "Marcia"],
            frases: [
                "Boa noite, pessoal!",
                "Finalmente consegui conectar!",
                "Minha internet caiu três vezes hoje.",
                "Alguém mais usando modem de 56k?",
                "Essa sala está movimentada hoje!"
            ]
        },

        "Música": {
            usuarios: ["BiaFM", "DJLeo", "NinaMPB", "Baixo84"],
            frases: [
                "Alguém aí curte Iron Maiden?",
                "Gravei o especial de samba da rádio.",
                "Comprei um disco novo hoje.",
                "Já ouviram o disco novo dos Racionais?",
                "Alguém toca guitarra aqui?",
                "Quem tem a fita das Spice Girls?"
            ]
        },

        "Informática": {
            usuarios: ["ByteMan", "LinuxUser", "Pentium", "DOSMaster"],
            frases: [
                "Alguém programa em C?",
                "Instalei o Windows 95 ontem.",
                "Estou querendo comprar mais memória RAM.",
                "Finalmente consegui configurar meu modem.",
                "Linux é muito interessante.",
                "Meu computador tem 16 MB de RAM!"
            ]
        },

        "Games": {
            usuarios: ["DoomGuy", "Player97", "QuakeMan", "Gamer"],
            frases: [
                "Alguém jogando Quake?",
                "DOOM II continua sendo incrível.",
                "Diablo é muito viciante!",
                "Preciso de uma placa de vídeo melhor.",
                "Passei a madrugada jogando Warcraft II."
            ]
        },

        "Esportes": {
            usuarios: ["Duda10", "BetoGol", "LiaVolei", "GuiBike"],
            frases: ["Quem vai à final do futsal no sábado?", "Hoje acertei meu primeiro saque por cima!", "Domingo tem pedal na praça.", "Alguém acompanhou a corrida pelo rádio?"]
        },

        "Amizades": {
            usuarios: ["Lua97", "BiaFlor", "RafaSol", "CaioWeb"],
            frases: ["Primeira vez na sala?", "Quem também coleciona cartões telefônicos?", "Qual seria o nome da sua banda?", "Acabei de montar minha primeira homepage!"]
        },

        "Cinema": {
            usuarios: ["VHSMan", "Cinema97", "FilmFan", "Rocky"],
            frases: [
                "Aluguei uma fita VHS hoje.",
                "O Rei Leão sempre me faz chorar!",
                "Alguém assistiu Jurassic Park?",
                "De Volta para o Futuro é sensacional.",
                "Não esqueçam de rebobinar as fitas!"
            ]
        }
    };

    V15Sites["www.chat.v15.net"] = `

        <style>

            #v15Chat {
                background: #c0c0c0;
                color: #000000;
                padding: 4px;
                font: 12px Arial, sans-serif;
                border: 2px outset #eeeeee;
            }

            .chat97-titulo {
                background: #000080;
                color: #ffffff;
                font-weight: bold;
                padding: 6px;
            }

            .chat97-login {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 6px;
                padding: 8px;
            }

            .chat97-login button {
                grid-column: 1 / -1;
            }

            .chat97-area {
                display: grid;
                grid-template-columns: minmax(0, 1fr) 105px;
                gap: 4px;
            }

            #v15Chat [hidden] {
                display: none !important;
            }

            #chatMensagens {
                height: 210px;
                overflow-y: auto;
                overflow-wrap: anywhere;
                background: #ffffff;
                border: 2px inset #c0c0c0;
                padding: 6px;
                font: 12px "Courier New", monospace;
            }

            #chatMensagens p {
                margin: 4px 0;
            }

            #chatUsuarios {
                background: #ffffff;
                border: 2px inset #c0c0c0;
                padding: 6px;
                overflow-wrap: anywhere;
            }

            #chatUsuarios p {
                margin: 5px 0;
            }

            .chat97-sistema {
                color: #008000;
            }

            .chat97-propria {
                color: #000080;
                font-weight: bold;
            }

            .chat97-envio {
                display: flex;
                gap: 4px;
                margin-top: 5px;
            }

            .chat97-envio input {
                flex: 1;
                min-width: 0;
            }

            #chatStatus {
                padding: 5px;
                margin-top: 5px;
                border: 1px inset #c0c0c0;
            }

        </style>

        <div id="v15Chat">

            <div class="chat97-titulo">
                V15 Chat 1.1 - Internet Relay Chat
            </div>

            <form id="chatLogin" class="chat97-login">

                <div>
                    <label for="chatApelido">Apelido:</label>
                    <input
                        id="chatApelido"
                        value="Viajante"
                        maxlength="18"
                        required
                    >
                </div>

                <div>
                    <label for="chatSala">Sala:</label>

                    <select id="chatSala">
                        ${Object.keys(salas).map(nome =>
                            `<option value="${nome}">#${nome}</option>`
                        ).join("")}
                    </select>
                </div>

                <button type="submit">
                    Entrar na sala
                </button>

            </form>

            <div id="chatPainel" hidden>

                <div class="chat97-area">

                    <div id="chatMensagens"></div>

                    <div id="chatUsuarios"></div>

                </div>

                <form id="chatEnvio" class="chat97-envio">

                    <input
                        id="chatTexto"
                        maxlength="300"
                        placeholder="Digite sua mensagem..."
                        autocomplete="off"
                        required
                    >

                    <button type="submit">
                        Enviar
                    </button>

                </form>

                <button id="chatSair" type="button">
                    Sair da sala
                </button>

            </div>

            <div id="chatStatus">
                Aguardando conexão ao servidor IRC...
            </div>

            <p>
                <a href="#" data-site="www.v15.net">
                    Retornar ao portal
                </a>
            </p>

        </div>
    `;

    function sortear(lista) {
        return lista[Math.floor(Math.random() * lista.length)];
    }

    function horario() {

        const agora = new Date();

        return String(agora.getHours()).padStart(2, "0") +
            ":" +
            String(agora.getMinutes()).padStart(2, "0");
    }

    function informar(texto) {

        const status = document.getElementById("chatStatus");

        if (status) {
            status.textContent = texto;
        }
    }

    function escrever(texto, classe = "") {

        const area = document.getElementById("chatMensagens");

        if (!area) {
            return;
        }

        const linha = document.createElement("p");

        linha.className = classe;
        linha.textContent = "[" + horario() + "] " + texto;

        area.appendChild(linha);

        // Evitar o acúmulo excessivo de mensagens
        while (area.children.length > 150) {
            area.firstElementChild.remove();
        }

        area.scrollTop = area.scrollHeight;
    }

    function atualizarUsuarios() {

        const area = document.getElementById("chatUsuarios");

        if (!area) {
            return;
        }

        area.replaceChildren();

        const titulo = document.createElement("strong");

        titulo.textContent =
            "Usuários (" + (participantes.length + 1) + ")";

        area.appendChild(titulo);

        [apelido, ...participantes].forEach(function (nome) {

            const item = document.createElement("p");

            item.textContent = nome;

            area.appendChild(item);
        });
    }

    function pararEventos() {

        clearInterval(temporizador);
        clearTimeout(resposta);
    }

    function iniciarEventos() {

        pararEventos();

        const painel = document.getElementById("v15Chat");

        temporizador = setInterval(function () {

            // Interromper eventos ao sair do site
            if (!painel.isConnected || !salaAtual) {

                pararEventos();

                return;
            }

            const sala = salas[salaAtual];
            const sorteio = Math.random();

            if (sorteio < 0.15) {

                const ausentes = sala.usuarios.filter(function (nome) {
                    return !participantes.includes(nome);
                });

                if (ausentes.length > 0) {

                    const nome = sortear(ausentes);

                    participantes.push(nome);

                    escrever(
                        "*** " + nome + " entrou na sala.",
                        "chat97-sistema"
                    );

                    atualizarUsuarios();
                }

            } else if (sorteio < 0.25) {

                // Manter pelo menos dois usuários fictícios
                if (participantes.length > 2) {

                    const nome = sortear(participantes);

                    participantes = participantes.filter(function (p) {
                        return p !== nome;
                    });

                    escrever(
                        "*** " + nome + " saiu da sala.",
                        "chat97-sistema"
                    );

                    atualizarUsuarios();
                }

            } else if (sorteio < 0.80) {

                const usuario = sortear(participantes);
                const frase = sortear(sala.frases);

                escrever("<" + usuario + "> " + frase);
            }

        }, 6500);
    }

    function entrarSala() {

        const nome = document.getElementById("chatApelido").value.trim();
        const sala = document.getElementById("chatSala").value;

        if (!/^[a-zA-Z0-9_-]{2,18}$/.test(nome)) {

            informar("Use um apelido de 2 a 18 letras ou números.");

            return;
        }

        if (salas[sala].usuarios.some(function (usuario) {
            return usuario.toLowerCase() === nome.toLowerCase();
        })) {

            informar("Este apelido já está em uso.");

            return;
        }

        pararEventos();

        apelido = nome;
        salaAtual = sala;

        participantes = salas[sala].usuarios.slice(0, 3);

        document.getElementById("chatPainel").hidden = false;

        document.getElementById("chatMensagens").textContent = "";

        escrever(
            "*** Conectado ao servidor irc.v15.net",
            "chat97-sistema"
        );

        escrever(
            "*** " + apelido + " entrou em #" + salaAtual,
            "chat97-sistema"
        );

        escrever(
            "<" + participantes[0] + "> Seja bem-vindo, " +
            apelido + "!"
        );

        atualizarUsuarios();

        informar("Conectado | Canal: #" + salaAtual);

        iniciarEventos();

        document.getElementById("chatTexto").focus();
    }

    function gerarResposta(mensagem) {

        const texto = mensagem.toLowerCase();

        if (/^(oi|olá|ola|e aí|boa noite|bom dia|boa tarde)\b/.test(texto)) {

            return sortear([
                "Olá, " + apelido + "!",
                "Tudo bem, " + apelido + "?",
                "E aí! Seja bem-vindo!"
            ]);
        }

        if (/futsal|futebol|gol/.test(texto)) return "A final de sábado promete!";
        if (/samba|rap|mpb|pop/.test(texto)) return "Tem espaço no lado B da minha fita. Que faixa você indica?";
        if (/amizade|amigos/.test(texto)) return "Puxe uma cadeira! Qual é seu passatempo favorito?";

        if (texto.includes("maiden")) {
            return "Iron Maiden é muito bom! Quem tem a fita das Spice Girls?";
        }

        if (texto.includes("linux")) {
            return "Estou querendo experimentar o Linux.";
        }

        if (texto.includes("modem")) {
            return "O meu modem ainda é de 33.600 bps.";
        }

        if (texto.includes("doom")) {
            return "DOOM é um dos meus jogos favoritos!";
        }

        if (texto.includes("rei leão")) {
            return "Assisti esse filme em VHS!";
        }

        if (texto.includes("?")) {
            return sortear([
                "Boa pergunta!",
                "Não sei ao certo.",
                "Alguém na sala sabe responder?"
            ]);
        }

        return sortear([
            "Interessante!",
            "Concordo com você.",
            "Legal, " + apelido + "!",
            "Pode crer! :D",
            "Hahahaha!",
            "Conte mais sobre isso."
        ]);
    }

    function enviarMensagem() {

        const campo = document.getElementById("chatTexto");
        const mensagem = campo.value.trim();

        if (!mensagem || !salaAtual) {
            return;
        }

        escrever(
            "<" + apelido + "> " + mensagem,
            "chat97-propria"
        );

        campo.value = "";
        campo.focus();

        // Nem toda mensagem recebe resposta
        if (Math.random() < 0.80) {

            clearTimeout(resposta);

            const painel = document.getElementById("v15Chat");

            resposta = setTimeout(function () {

                if (!painel.isConnected || !salaAtual) {
                    return;
                }

                const usuario = sortear(participantes);

                escrever(
                    "<" + usuario + "> " +
                    gerarResposta(mensagem)
                );

            }, 1800 + Math.random() * 3000);
        }
    }

    function sairSala() {

        pararEventos();

        salaAtual = "";
        participantes = [];

        document.getElementById("chatPainel").hidden = true;

        informar("Você saiu da sala de bate-papo.");
    }

    return {

        abrir: function () {

            pararEventos();

            salaAtual = "";
            participantes = [];

            document.getElementById("chatLogin")
                .addEventListener("submit", function (evento) {

                    evento.preventDefault();

                    entrarSala();
                });

            document.getElementById("chatEnvio")
                .addEventListener("submit", function (evento) {

                    evento.preventDefault();

                    enviarMensagem();
                });

            document.getElementById("chatSair")
                .addEventListener("click", sairSala);
        }
    };

})();
