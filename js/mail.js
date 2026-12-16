
const V15Mail = (() => {

    const contatos = [
        "suporte@v15.net",
        "lina@linahome.net",
        "balcao@videoclube.net",
        "contato@fitamix.net",
        "vendas@microshop.net",
        "redacao@gazeta.net",
        "contato@gamezone.net"
    ];

    const mensagensAleatorias = [
        { de: "lina@linahome.net", assunto: "Final do futsal", texto: "Vou fotografar a final no sábado. Depois conto como foi na sala Esportes!" },
        { de: "balcao@videoclube.net", assunto: "Sessão de férias", texto: "Esqueceram de Mim voltou à prateleira. Passe na locadora e leve também O Rei Leão!" },
        {
            de: "contato@fitamix.net",
            assunto: "Qual música abre o lado B?",
            texto: "Já gravamos rap, axé e metal no lado A. Responda com sua sugestão para fechar a fita!"
        },
        {
            de: "vendas@microshop.net",
            assunto: "Ofertas de Natal",
            texto: "Conheça nossas ofertas de computadores Pentium e modems de 56.000 bps."
        },
        {
            de: "redacao@gazeta.net",
            assunto: "Boletim de notícias",
            texto: "Acompanhe as novidades do mundo da informática em nosso jornal eletrônico."
        },
        {
            de: "contato@gamezone.net",
            assunto: "Novidades sobre jogos",
            texto: "Confira nossa seleção de jogos de computador para dezembro de 1997."
        },
        {
            de: "suporte@v15.net",
            assunto: "Manutenção programada",
            texto: "Informamos que nossos servidores passarão por manutenção durante a madrugada."
        }
    ];

    let caixa = {
        entrada: [
            { de: "lina@linahome.net", assunto: "Minha primeira página!", texto: "Oi! Digite www.linahome.net no Navigator e veja meu cantinho. Mais tarde estarei na sala Amizades. Até lá!" },
            {
                de: "suporte@v15.net",
                assunto: "Bem-vindo à V15 Mail!",
                texto: "Prezado assinante,\n\nBem-vindo ao nosso serviço de correio eletrônico.\n\nAtenciosamente,\nEquipe V15 Internet."
            }
        ],
        enviadas: []
    };

    let pastaAtual = "entrada";

    // Recuperar mensagens salvas
    try {
        const salvo = JSON.parse(
            localStorage.getItem("v15_mail")
        );

        if (
            salvo &&
            Array.isArray(salvo.entrada) &&
            Array.isArray(salvo.enviadas)
        ) {
            caixa = salvo;
        }

    } catch (erro) {
        console.log("Armazenamento indisponível.");
    }

    function salvar() {
        try {
            localStorage.setItem(
                "v15_mail",
                JSON.stringify(caixa)
            );
        } catch (erro) {
            console.log("Mensagens mantidas em memória.");
        }
    }

    // Registrar o novo endereço na internet fictícia
    V15Sites["www.mail.v15.net"] = `

        <style>

            #v15Mail {
                background: #c0c0c0;
                color: #000000;
                padding: 4px;
                font: 12px Arial, sans-serif;
                border: 2px outset #eeeeee;
            }

            .mail-titulo {
                background: #000080;
                color: #ffffff;
                font-weight: bold;
                padding: 6px;
            }

            .mail-ferramentas {
                display: flex;
                flex-wrap: wrap;
                gap: 4px;
                padding: 6px 0;
            }

            .mail-layout {
                display: grid;
                grid-template-columns: 115px minmax(0, 1fr);
                gap: 4px;
            }

            .mail-pastas,
            #mailConteudo {
                background: #ffffff;
                border: 2px inset #c0c0c0;
                padding: 8px;
                min-height: 230px;
            }

            .mail-pastas button {
                display: block;
                width: 100%;
                margin-bottom: 5px;
                text-align: left;
                font-size: 11px;
            }

            #mailConteudo details {
                padding: 8px 0;
                border-bottom: 1px solid #cccccc;
            }

            #mailConteudo summary {
                cursor: pointer;
                color: #000080;
                font-weight: bold;
            }

            #mailConteudo textarea {
                width: 100%;
                height: 100px;
                resize: vertical;
                border: 2px inset #c0c0c0;
                font-family: monospace;
            }

            #mailConteudo p {
                white-space: pre-wrap;
                overflow-wrap: anywhere;
            }

            #mailStatus {
                padding: 5px;
                margin-top: 4px;
                border: 1px inset #c0c0c0;
            }

        </style>

        <div id="v15Mail">

            <div class="mail-titulo">
                V15 Mail 1.1 - Correio Eletrônico
            </div>

            <div class="mail-ferramentas">

                <button data-mail="novo">
                    Nova mensagem
                </button>

                <button data-mail="receber">
                    Receber mensagens
                </button>

                <button data-site="www.v15.net">
                    Portal
                </button>

            </div>

            <div class="mail-layout">

                <div class="mail-pastas">

                    <strong>Pastas locais</strong>

                    <hr>

                    <button data-mail="entrada">
                        Caixa de entrada
                    </button>

                    <button data-mail="enviadas">
                        Enviadas
                    </button>

                    <button data-mail="contatos">
                        Contatos
                    </button>

                </div>

                <div id="mailConteudo"></div>

            </div>

            <div id="mailStatus">
                Serviço de correio eletrônico V15.
            </div>

        </div>
    `;

    function informar(mensagem) {

        const status = document.getElementById("mailStatus");

        if (status) {
            status.textContent = mensagem;
        }
    }

    function mostrarPasta(pasta) {

        const area = document.getElementById("mailConteudo");

        if (!area) {
            return;
        }

        pastaAtual = pasta;

        area.replaceChildren();

        const titulo = document.createElement("h3");

        titulo.textContent = pasta === "entrada"
            ? "Caixa de entrada"
            : "Mensagens enviadas";

        area.appendChild(titulo);

        const mensagens = caixa[pasta];

        if (mensagens.length === 0) {

            const aviso = document.createElement("p");

            aviso.textContent = "Nenhuma mensagem.";

            area.appendChild(aviso);
        }

        mensagens.forEach(function (msg, indice) {

            const item = document.createElement("details");

            const assunto = document.createElement("summary");
            assunto.textContent = msg.assunto;

            const remetente = document.createElement("p");

            remetente.textContent = pasta === "entrada"
                ? "De: " + msg.de
                : "Para: " + msg.para;

            const texto = document.createElement("p");
            texto.textContent = msg.texto;

            const excluir = document.createElement("button");

            excluir.textContent = "Excluir";
            excluir.dataset.mail = "excluir";
            excluir.dataset.indice = indice;

            item.append(
                assunto,
                remetente,
                texto,
                excluir
            );

            area.appendChild(item);
        });

        informar(mensagens.length + " mensagem(ns).");
    }

    function novaMensagem() {

        const area = document.getElementById("mailConteudo");

        area.innerHTML = `

            <h3>Nova mensagem</h3>

            <form id="mailFormulario">

                <label>Para:</label>

                <input
                    type="email"
                    id="mailPara"
                    list="mailContatos"
                    required
                >

                <datalist id="mailContatos">

                    ${contatos.map(function (contato) {

                        return '<option value="' +
                            contato + '"></option>';

                    }).join("")}

                </datalist>

                <label>Assunto:</label>

                <input
                    type="text"
                    id="mailAssunto"
                    required
                >

                <label>Mensagem:</label>

                <textarea
                    id="mailTexto"
                    required
                ></textarea>

                <br><br>

                <button type="submit">
                    Enviar mensagem
                </button>

                <button type="button" data-mail="entrada">
                    Cancelar
                </button>

            </form>
        `;

        informar("Compondo nova mensagem...");
    }

    function receberMensagens() {

        // 65% de chance de encontrar uma nova mensagem
        if (Math.random() < 0.65) {

            const indice = Math.floor(
                Math.random() * mensagensAleatorias.length
            );

            caixa.entrada.unshift({
                ...mensagensAleatorias[indice]
            });

            salvar();

            mostrarPasta("entrada");

            informar("1 nova mensagem recebida.");

        } else {

            informar("Nenhuma mensagem nova no servidor.");
        }
    }

    function mostrarContatos() {

        const area = document.getElementById("mailConteudo");

        area.replaceChildren();

        const titulo = document.createElement("h3");
        titulo.textContent = "Catálogo de endereços";

        area.appendChild(titulo);

        contatos.forEach(function (contato) {

            const item = document.createElement("p");
            item.textContent = contato;

            area.appendChild(item);
        });

        informar(contatos.length + " contatos cadastrados.");
    }

    const navegador = document.getElementById("navPagina");

    navegador.addEventListener("click", function (evento) {

        const botao = evento.target.closest("[data-mail]");

        if (!botao || !botao.closest("#v15Mail")) {
            return;
        }

        const acao = botao.dataset.mail;

        switch (acao) {

            case "entrada":
                mostrarPasta("entrada");
                break;

            case "enviadas":
                mostrarPasta("enviadas");
                break;

            case "novo":
                novaMensagem();
                break;

            case "receber":
                receberMensagens();
                break;

            case "contatos":
                mostrarContatos();
                break;

            case "excluir":

                caixa[pastaAtual].splice(
                    Number(botao.dataset.indice),
                    1
                );

                salvar();

                mostrarPasta(pastaAtual);

                informar("Mensagem excluída.");

                break;
        }

    });

    navegador.addEventListener("submit", function (evento) {

        if (evento.target.id !== "mailFormulario") {
            return;
        }

        evento.preventDefault();

        const para = document.getElementById(
            "mailPara"
        ).value.trim();

        const assunto = document.getElementById(
            "mailAssunto"
        ).value.trim();

        const texto = document.getElementById(
            "mailTexto"
        ).value.trim();

        if (!para || !assunto || !texto) {

            informar("Preencha todos os campos.");
            return;
        }

        caixa.enviadas.unshift({
            para: para,
            assunto: assunto,
            texto: texto
        });

        salvar();

        mostrarPasta("enviadas");

        informar("Mensagem enviada com sucesso!");

    });

    return {

        abrir: function () {

            mostrarPasta("entrada");

        }
    };

})();
