
window.V15Conta = (() => {

    const planos = {
        basico: {
            nome: "V15 Básico",
            mensalidade: 1990,
            minuto: 5
        },
        ilimitado: {
            nome: "V15 Ilimitado",
            mensalidade: 3990,
            minuto: 0
        }
    };

    const valorPulso = 10;

    let sessao = null;
    let temporizador;

    let dados = {
        planos: {},
        historico: []
    };

    // Recuperar dados armazenados

    try {

        const salvo = JSON.parse(
            localStorage.getItem("v15_conta")
        );

        if (salvo && Array.isArray(salvo.historico)) {
            dados = salvo;
            dados.planos = dados.planos || {};
        }

    } catch (erro) {
        console.log("Dados da conta indisponíveis.");
    }

    function salvar() {

        try {

            localStorage.setItem(
                "v15_conta",
                JSON.stringify(dados)
            );

        } catch (erro) {
            console.log("Dados mantidos em memória.");
        }
    }

    // Interface da Central do Assinante

    window.V15Sites["www.conta.v15.net"] = `

        <style>

            #v15Conta {
                background: #c0c0c0;
                color: #000000;
                font: 12px Arial, sans-serif;
                padding: 4px;
                border: 2px outset #eeeeee;
            }

            .conta97-titulo {
                background: #000080;
                color: #ffffff;
                padding: 6px;
                font-weight: bold;
            }

            .conta97-painel {
                background: #ffffff;
                border: 2px inset #c0c0c0;
                padding: 10px;
                margin: 6px 0;
                overflow-x: auto;
            }

            .conta97-painel h3 {
                color: #000080;
                border-bottom: 1px solid #aaaaaa;
                padding-bottom: 6px;
            }

            .conta97-painel p {
                margin: 8px 0;
            }

            .conta97-total {
                background: #ffffcc;
                border: 2px solid #000080;
                padding: 12px;
                color: #000080;
                font-size: 20px;
                font-weight: bold;
                text-align: center;
            }

            .conta97-tabela {
                width: 100%;
                border-collapse: collapse;
                font-size: 11px;
            }

            .conta97-tabela th {
                background: #000080;
                color: #ffffff;
            }

            .conta97-tabela th,
            .conta97-tabela td {
                border: 1px solid #aaaaaa;
                padding: 6px;
                text-align: left;
            }

            #contaStatus {
                border: 1px inset #c0c0c0;
                padding: 5px;
            }

        </style>

        <div id="v15Conta">

            <div class="conta97-titulo">
                V15 Internet - Central do Assinante
            </div>

            <div class="conta97-painel">

                <h3>Plano de assinatura</h3>

                <label for="contaPlano">
                    Plano contratado:
                </label>

                <select id="contaPlano">
                    <option value="basico">
                        V15 Básico - R$ 19,90
                    </option>

                    <option value="ilimitado">
                        V15 Ilimitado - R$ 39,90
                    </option>
                </select>

                <p id="contaDescricao"></p>

                <small>
                    A escolha do plano vale para toda
                    a fatura do mês simulado.
                </small>

            </div>

            <div class="conta97-painel">

                <h3>Conexão atual</h3>

                <p id="contaTempo"></p>
                <p id="contaVelocidade"></p>
                <p id="contaTarifa"></p>
                <p id="contaPulsos"></p>
                <p id="contaCusto"></p>

            </div>

            <div class="conta97-painel">

                <h3>Demonstrativo mensal</h3>

                <p id="contaReferencia"></p>
                <p id="contaTotalTempo"></p>
                <p id="contaMensalidade"></p>
                <p id="contaInternet"></p>
                <p id="contaTelefone"></p>

                <div class="conta97-total" id="contaTotal">
                    R$ 0,00
                </div>

                <p>
                    <small>
                        Fatura estimada, incluindo
                        a conexão atual.
                    </small>
                </p>

            </div>

            <div class="conta97-painel">

                <h3>Histórico de conexões</h3>

                <table class="conta97-tabela">

                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Duração</th>
                            <th>Pulsos</th>
                            <th>Telefone</th>
                        </tr>
                    </thead>

                    <tbody id="contaHistorico"></tbody>

                </table>

            </div>

            <div id="contaStatus">
                Sistema de tarifação operacional.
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

    function moeda(centavos) {

        return (centavos / 100).toLocaleString(
            "pt-BR",
            {
                style: "currency",
                currency: "BRL"
            }
        );
    }

    function formatarTempo(segundos) {

        const horas = Math.floor(segundos / 3600);
        const minutos = Math.floor(segundos % 3600 / 60);
        const seg = segundos % 60;

        return String(horas).padStart(2, "0") + ":" +
               String(minutos).padStart(2, "0") + ":" +
               String(seg).padStart(2, "0");
    }

    function mesReferencia(data) {

        return data.getFullYear() + "-" +
            String(data.getMonth() + 1).padStart(2, "0");
    }

    function mesAtual() {

        return mesReferencia(
            sessao ? new Date(sessao.inicio) : new Date()
        );
    }

    function obterPlano() {

        const escolha = dados.planos[mesAtual()];

        return planos[escolha] || planos.basico;
    }

    // Verificar horário econômico

    function horarioEconomico(data) {

        const dia = data.getDay();
        const hora = data.getHours();

        return dia === 0 ||
               dia === 6 ||
               hora < 6;
    }

    // Calcular duração e pulsos de uma conexão

    function calcularConexao(conexao, segundos) {

        const minutos = Math.max(
            1,
            Math.ceil(segundos / 60)
        );

        const pulsos = conexao.economico
            ? 1
            : Math.max(1, Math.ceil(segundos / 180));

        return {
            segundos: segundos,
            minutos: minutos,
            pulsos: pulsos,
            telefone: pulsos * valorPulso
        };
    }

    function duracaoAtual() {

        if (!sessao) {
            return 0;
        }

        return Math.max(
            0,
            Math.ceil(
                (performance.now() - sessao.relogio) / 1000
            )
        );
    }

    // Iniciar a tarifação após conectar o modem

    function iniciar(bps) {

        if (sessao) {
            return;
        }

        const agora = new Date();

        sessao = {
            inicio: agora.getTime(),
            relogio: performance.now(),
            velocidade: Number(bps),
            economico: horarioEconomico(agora)
        };
    }

    // Registrar a conexão ao desconectar

    function encerrar() {

        if (!sessao) {
            return;
        }

        const registro = calcularConexao(
            sessao,
            duracaoAtual()
        );

        dados.historico.unshift({

            inicio: sessao.inicio,
            velocidade: sessao.velocidade,
            economico: sessao.economico,

            ...registro

        });

        sessao = null;

        clearInterval(temporizador);

        salvar();
    }

    // Atualizar demonstrativo mensal

    function atualizarFatura() {

        const plano = obterPlano();

        let segundos = 0;
        let minutos = 0;
        let telefone = 0;
        let pulsos = 0;

        dados.historico.forEach(function (registro) {

            const mes = mesReferencia(
                new Date(registro.inicio)
            );

            if (mes === mesAtual()) {

                segundos += registro.segundos;
                minutos += registro.minutos;
                telefone += registro.telefone;
                pulsos += registro.pulsos;
            }

        });

        if (sessao) {

            const atual = calcularConexao(
                sessao,
                duracaoAtual()
            );

            segundos += atual.segundos;
            minutos += atual.minutos;
            telefone += atual.telefone;
            pulsos += atual.pulsos;
        }

        const internet = minutos * plano.minuto;

        const total =
            plano.mensalidade +
            internet +
            telefone;

        elemento("contaReferencia").textContent =
            "Referência: " + mesAtual();

        elemento("contaTotalTempo").textContent =
            "Tempo acumulado: " +
            formatarTempo(segundos);

        elemento("contaMensalidade").textContent =
            "Mensalidade: " +
            moeda(plano.mensalidade);

        elemento("contaInternet").textContent =
            "Acesso à internet: " + moeda(internet);

        elemento("contaTelefone").textContent =
            "Telefone (" + pulsos + " pulsos): " +
            moeda(telefone);

        elemento("contaTotal").textContent =
            "TOTAL: " + moeda(total);
    }

    // Atualizar informações da sessão em tempo real

    function atualizarSessao() {

        if (!elemento("v15Conta") || !sessao) {
            return;
        }

        const plano = obterPlano();

        const atual = calcularConexao(
            sessao,
            duracaoAtual()
        );

        const custo =
            atual.telefone +
            atual.minutos * plano.minuto;

        elemento("contaTempo").textContent =
            "Tempo conectado: " +
            formatarTempo(atual.segundos);

        elemento("contaVelocidade").textContent =
            "Modem: " + sessao.velocidade + " bps";

        elemento("contaTarifa").textContent =
            "Tarifa: " +
            (sessao.economico ? "Econômica" : "Normal");

        elemento("contaPulsos").textContent =
            "Pulsos telefônicos: " + atual.pulsos;

        elemento("contaCusto").textContent =
            "Custo da conexão: " + moeda(custo);

        atualizarFatura();
    }

    // Exibir histórico das conexões

    function mostrarHistorico() {

        const tabela = elemento("contaHistorico");

        tabela.replaceChildren();

        const registros = dados.historico.filter(
            function (registro) {

                return mesReferencia(
                    new Date(registro.inicio)
                ) === mesAtual();
            }
        );

        if (registros.length === 0) {

            const linha = document.createElement("tr");
            const coluna = document.createElement("td");

            coluna.colSpan = 4;
            coluna.textContent = "Nenhuma conexão registrada.";

            linha.appendChild(coluna);
            tabela.appendChild(linha);

            return;
        }

        registros.forEach(function (registro) {

            const linha = document.createElement("tr");

            const valores = [

                new Date(registro.inicio)
                    .toLocaleString("pt-BR"),

                formatarTempo(registro.segundos),

                registro.pulsos,

                moeda(registro.telefone)

            ];

            valores.forEach(function (valor) {

                const coluna = document.createElement("td");

                coluna.textContent = valor;

                linha.appendChild(coluna);
            });

            tabela.appendChild(linha);
        });
    }

    function atualizarPlano() {

        const plano = obterPlano();

        elemento("contaDescricao").textContent =
            "Mensalidade: " +
            moeda(plano.mensalidade) +
            " | Minuto conectado: " +
            moeda(plano.minuto);

        atualizarSessao();
        atualizarFatura();
    }

    // Registrar sessão ao fechar a aplicação

    window.addEventListener("pagehide", function (evento) {

        if (!evento.persisted) {
            encerrar();
        }

    });

    return {

        iniciar: iniciar,

        encerrar: encerrar,

        abrir: function () {

            clearInterval(temporizador);

            const painel = elemento("v15Conta");
            const seletor = elemento("contaPlano");

            seletor.value =
                dados.planos[mesAtual()] === "ilimitado"
                    ? "ilimitado"
                    : "basico";

            seletor.addEventListener("change", function () {

                dados.planos[mesAtual()] = seletor.value;

                salvar();

                atualizarPlano();

                elemento("contaStatus").textContent =
                    "Plano mensal atualizado.";
            });

            atualizarPlano();

            mostrarHistorico();

            temporizador = setInterval(function () {

                if (!painel.isConnected) {

                    clearInterval(temporizador);

                    return;
                }

                atualizarSessao();

            }, 1000);
        }
    };

})();
