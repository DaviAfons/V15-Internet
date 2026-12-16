window.V15Downloads = (() => {

    const arquivos = [
        {
            nome: "DOOM Shareware",
            arquivo: "doom19.zip",
            tamanho: 2400000
        },
        {
            nome: "Quake Demo",
            arquivo: "quake106.zip",
            tamanho: 8700000
        },
        {
            nome: "Winamp",
            arquivo: "winamp.zip",
            tamanho: 480000
        },
        {
            nome: "Pacote de wallpapers",
            arquivo: "wallpaper.zip",
            tamanho: 850000
        },
        {
            nome: "MIDI • Samba de verão", arquivo: "samba.mid", tamanho: 32000
        },
        { nome: "MIDI • Pop de garagem", arquivo: "pop.mid", tamanho: 38000 },
        { nome: "Mapas para Quake", arquivo: "mapas.zip", tamanho: 540000 },
        {
            nome: "MIDI • Heavy metal",
            arquivo: "metal.mid",
            tamanho: 45000
        },
        {
            nome: "Utilitários DOS",
            arquivo: "dosutils.zip",
            tamanho: 320000
        }
    ];

    let historico = [];
    let temporizador;
    let transferencia = null;

    try {

        const salvo = JSON.parse(
            localStorage.getItem("v15_downloads")
        );

        if (Array.isArray(salvo)) {
            historico = salvo;
        }

    } catch (erro) {
        console.log("Histórico indisponível.");
    }

    function salvarHistorico() {

        try {

            localStorage.setItem(
                "v15_downloads",
                JSON.stringify(historico)
            );

        } catch (erro) {
            console.log("Histórico mantido em memória.");
        }
    }

    window.V15Sites["www.downloads.v15.net"] = `

        <style>

            #v15Downloads {
                background: #c0c0c0;
                color: #000000;
                font: 12px Arial, sans-serif;
                padding: 4px;
                border: 2px outset #eeeeee;
            }

            .download97-titulo {
                background: #000080;
                color: #ffffff;
                font-weight: bold;
                padding: 6px;
            }

            .download97-painel {
                background: #ffffff;
                border: 2px inset #c0c0c0;
                padding: 10px;
                margin: 6px 0;
            }

            .download97-painel p {
                margin: 7px 0;
            }

            .download97-botoes {
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
                margin-top: 10px;
            }

            #downloadBarra {
                width: 100%;
                height: 22px;
                accent-color: #000080;
            }

            #downloadPercentual {
                text-align: center;
                font-weight: bold;
            }

            #downloadAcelerado {
                width: auto;
            }

            #downloadHistorico {
                padding-left: 20px;
                overflow-wrap: anywhere;
            }

            #downloadHistorico li {
                padding: 5px;
                border-bottom: 1px dashed #aaaaaa;
            }

            #downloadStatus {
                border: 1px inset #c0c0c0;
                padding: 6px;
                margin-top: 5px;
            }

        </style>

        <div id="v15Downloads">

            <div class="download97-titulo">
                V15 Download Manager 1.1
            </div>

            <div class="download97-painel">

                <h3>Servidor de arquivos V15</h3>

                <label for="downloadArquivo">
                    Selecione um arquivo:
                </label>

                <select id="downloadArquivo"></select>

                <p id="downloadTamanho"></p>

                <label>

                    <input
                        type="checkbox"
                        id="downloadAcelerado"
                        checked
                    >

                    Transferência acelerada (20x)

                </label>

                <button id="downloadIniciar" type="button">
                    Iniciar download
                </button>

            </div>

            <div class="download97-painel">

                <strong id="downloadNome">
                    Nenhuma transferência ativa.
                </strong>

                <br><br>

                <progress
                    id="downloadBarra"
                    value="0"
                    max="100"
                ></progress>

                <p id="downloadPercentual">0%</p>

                <hr>

                <p id="downloadVelocidade">
                    Velocidade: 0 KB/s
                </p>

                <p id="downloadRecebido">
                    Recebido: 0 KB
                </p>

                <p id="downloadRestante">
                    Tempo restante: --
                </p>

                <div class="download97-botoes">

                    <button
                        id="downloadPausar"
                        type="button"
                        disabled
                    >
                        Pausar
                    </button>

                    <button
                        id="downloadCancelar"
                        type="button"
                        disabled
                    >
                        Cancelar
                    </button>

                </div>

            </div>

            <div class="download97-painel">

                <h3>Histórico de downloads</h3>

                <ul id="downloadHistorico"></ul>

                <button id="downloadLimpar" type="button">
                    Limpar histórico
                </button>

            </div>

            <div id="downloadStatus">
                Aguardando transferência...
            </div>

            <p>

                <a href="#" data-site="www.v15.net">
                    Retornar ao portal
                </a>

            </p>

        </div>

    `;

    function elemento(id) {
        return document.getElementById(id);
    }

    function informar(texto) {

        const status = elemento("downloadStatus");

        if (status) {
            status.textContent = texto;
        }
    }

    function formatarTamanho(bytes) {

        if (bytes >= 1000000) {

            return (bytes / 1000000).toFixed(2) + " MB";
        }

        return (bytes / 1000).toFixed(2) + " KB";
    }

    function formatarTempo(segundos) {

        const total = Math.ceil(segundos);

        const horas = Math.floor(total / 3600);

        const minutos = Math.floor(
            (total % 3600) / 60
        );

        const seg = total % 60;

        return String(horas).padStart(2, "0") + ":" +
               String(minutos).padStart(2, "0") + ":" +
               String(seg).padStart(2, "0");
    }

    function mostrarHistorico() {

        const lista = elemento("downloadHistorico");

        lista.replaceChildren();

        if (historico.length === 0) {

            const item = document.createElement("li");

            item.textContent = "Nenhum download concluído.";

            lista.appendChild(item);

            return;
        }

        historico.forEach(function (arquivo) {

            const item = document.createElement("li");

            item.textContent =
                arquivo.nome + " - " +
                formatarTamanho(arquivo.tamanho) +
                " - Concluído";

            lista.appendChild(item);

        });
    }

    function atualizarBotoes(ativo) {

        elemento("downloadArquivo").disabled = ativo;
        elemento("downloadAcelerado").disabled = ativo;
        elemento("downloadIniciar").disabled = ativo;

        elemento("downloadPausar").disabled = !ativo;
        elemento("downloadCancelar").disabled = !ativo;

        if (!ativo) {
            elemento("downloadPausar").textContent = "Pausar";
        }
    }

    function encerrarTransferencia() {

        clearInterval(temporizador);

        temporizador = null;
        transferencia = null;
    }

    function concluirDownload() {

        historico.unshift({
            nome: transferencia.arquivo.arquivo,
            tamanho: transferencia.arquivo.tamanho
        });

        salvarHistorico();

        elemento("downloadBarra").value = 100;

        elemento("downloadPercentual").textContent = "100%";

        elemento("downloadRestante").textContent =
            "Tempo restante: 00:00:00";

        encerrarTransferencia();

        atualizarBotoes(false);

        mostrarHistorico();

        informar("Transferência concluída com sucesso!");
    }

    function atualizarProgresso() {

        const t = transferencia;

        const percentual =
            (t.recebido / t.arquivo.tamanho) * 100;

        elemento("downloadBarra").value = percentual;

        elemento("downloadPercentual").textContent =
            percentual.toFixed(1) + "%";

        elemento("downloadRecebido").textContent =
            "Recebido: " +
            formatarTamanho(t.recebido) +
            " de " +
            formatarTamanho(t.arquivo.tamanho);

        const restante =
            (t.arquivo.tamanho - t.recebido) /
            (t.taxa * t.fator);

        elemento("downloadRestante").textContent =
            "Tempo restante: " +
            formatarTempo(restante);
    }

    function iniciarDownload(bps) {

        if (transferencia) {
            return;
        }

        const indice = Number(
            elemento("downloadArquivo").value
        );

        const arquivo = arquivos[indice];

        if (!arquivo) {
            return;
        }

        const fator =
            elemento("downloadAcelerado").checked ? 20 : 1;

        transferencia = {

            arquivo: arquivo,

            recebido: 0,

            // Aproveitamento simulado de 85% da conexão
            taxa: (bps / 8) * 0.85,

            fator: fator,

            pausado: false,

            ultimoTempo: performance.now()
        };

        const painel = elemento("v15Downloads");

        elemento("downloadNome").textContent =
            arquivo.arquivo;

        elemento("downloadVelocidade").textContent =
            "Velocidade: " +
            (transferencia.taxa / 1000).toFixed(2) +
            " KB/s" +
            (fator > 1 ? " (simulação 20x)" : "");

        atualizarBotoes(true);
        atualizarProgresso();

        informar("Recebendo dados do servidor...");

        temporizador = setInterval(function () {

            // Encerra o download se a página for fechada
            // ou se o modem for desconectado.
            if (!painel.isConnected) {

                encerrarTransferencia();

                return;
            }

            const agora = performance.now();

            const intervalo =
                (agora - transferencia.ultimoTempo) / 1000;

            transferencia.ultimoTempo = agora;

            if (transferencia.pausado) {
                return;
            }

            transferencia.recebido +=
                transferencia.taxa *
                transferencia.fator *
                intervalo;

            transferencia.recebido = Math.min(
                transferencia.recebido,
                transferencia.arquivo.tamanho
            );

            atualizarProgresso();

            if (
                transferencia.recebido >=
                transferencia.arquivo.tamanho
            ) {

                concluirDownload();
            }

        }, 250);
    }

    function pausarDownload() {

        if (!transferencia) {
            return;
        }

        transferencia.pausado = !transferencia.pausado;

        transferencia.ultimoTempo = performance.now();

        if (transferencia.pausado) {

            elemento("downloadPausar").textContent =
                "Retomar";

            informar("Transferência pausada.");

        } else {

            elemento("downloadPausar").textContent =
                "Pausar";

            informar("Recebendo dados do servidor...");
        }
    }

    function cancelarDownload() {

        encerrarTransferencia();

        elemento("downloadBarra").value = 0;

        elemento("downloadPercentual").textContent = "0%";

        elemento("downloadNome").textContent =
            "Nenhuma transferência ativa.";

        elemento("downloadRecebido").textContent =
            "Recebido: 0 KB";

        elemento("downloadVelocidade").textContent =
            "Velocidade: 0 KB/s";

        elemento("downloadRestante").textContent =
            "Tempo restante: --";

        atualizarBotoes(false);

        informar("Transferência cancelada.");
    }

    return {

        abrir: function (velocidadeModem) {

            encerrarTransferencia();

            const bps = Number(velocidadeModem) || 33600;

            const seletor = elemento("downloadArquivo");

            arquivos.forEach(function (arquivo, indice) {

                const opcao = document.createElement("option");

                opcao.value = indice;

                opcao.textContent =
                    arquivo.nome + " (" +
                    formatarTamanho(arquivo.tamanho) + ")";

                seletor.appendChild(opcao);

            });

            function atualizarTamanho() {

                const arquivo = arquivos[Number(seletor.value)];

                elemento("downloadTamanho").textContent =
                    "Nome: " + arquivo.arquivo +
                    " | Tamanho: " +
                    formatarTamanho(arquivo.tamanho);
            }

            seletor.addEventListener(
                "change",
                atualizarTamanho
            );

            elemento("downloadIniciar")
                .addEventListener("click", function () {

                    iniciarDownload(bps);
                });

            elemento("downloadPausar")
                .addEventListener("click", pausarDownload);

            elemento("downloadCancelar")
                .addEventListener("click", cancelarDownload);

            elemento("downloadLimpar")
                .addEventListener("click", function () {

                    historico = [];

                    salvarHistorico();

                    mostrarHistorico();

                    informar("Histórico removido.");
                });

            atualizarTamanho();

            mostrarHistorico();

            atualizarBotoes(false);

            informar("Servidor conectado a " + bps + " bps.");
        }
    };

})();
