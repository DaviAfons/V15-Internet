(() => {
  const navegador = document.getElementById("navegador");
  const endereco = document.getElementById("navEndereco");
  const pagina = document.getElementById("navPagina");
  const status = document.getElementById("navStatus");
  const progresso = document.getElementById("navProgresso");

  const voltar = document.getElementById("navVoltar");
  const avancar = document.getElementById("navAvancar");
  const atualizar = document.getElementById("navAtualizar");
  const inicio = document.getElementById("navInicio");
  const ir = document.getElementById("navIr");

  let historico = [];
  let posicao = -1;
  let carregamento;
  let velocidadeModem = 33600;
  let online = false;

  const sites = {
    ...V15Sites,
    "www.v15.net": `
    <div class="portal97">

        <header class="portal97-cabecalho">

            <h1>★ V15 INTERNET ★</h1>

            <p>O mundo está a uma ligação de distância!</p>

            <small>Desde 1995 conectando você ao mundo.</small>

        </header>

        <div class="portal97-letreiro">
            <span>
                NOVIDADE! ACESSO À INTERNET A 56.000 bps!
                &nbsp; ★ &nbsp;
                EXPERIMENTE A V15 INTERNET!
            </span>
        </div>

        <p class="portal97-data">
            Segunda-feira, 15 de dezembro de 1997
        </p>

        <div class="portal97-layout">

            <aside class="portal97-menu">

                <h3>Diretório de sites</h3>

                <a href="#" data-site="www.v15.net">
                    Página inicial
                </a>

                <a href="#" data-site="www.gazeta.net">
                    Notícias
                </a>

                <a href="#" data-site="www.som97.net">
                    Som 97 • Música
                </a>

                <a href="#" data-site="www.infoworld.net">
                    Informática
                </a>

                <a href="#" data-site="www.microshop.net">
                    Loja de informática
                </a>

                <a href="#" data-site="www.fitamix.net">
                    Clube Fita Mix
                </a>

                <a href="#" data-site="www.videoclube.net">
                    Locadora VHS
                </a>

                <a href="#" data-site="www.linahome.net">
                    Homepage da Lina
                </a>

                <a href="#" data-site="www.gamezone.net">
                    Portal de jogos
                </a>

                <h3>Serviços</h3>

                <a href="#" data-site="www.mail.v15.net">
    Correio eletrônico
</a>
               <a href="#" data-site="www.chat.v15.net">
    Bate-papo
</a>
                <a href="#" data-site="www.downloads.v15.net">
    Downloads
</a>

<a href="#" data-site="www.conta.v15.net">
    Central do Assinante
</a>
                <a href="#" data-site="www.webbusca.net">Busca na web</a>

                <h3>Seu provedor</h3>

                <div class="portal97-operacao">
                    <span class="portal97-led"></span>
                    Operacional
                </div>

            </aside>

            <main class="portal97-principal">

                <h3>Destaques do dia</h3>

                <article>

                    <a href="#" data-site="www.gazeta.net">
                        <strong>
                            Internet chega a cada vez mais lares
                        </strong>
                    </a>

                    <p>
                        Descubra como a rede mundial está
                        transformando a comunicação.
                    </p>

                </article>

                <article>

                    <a href="#" data-site="www.som97.net">
                        <strong>
                            Do rap ao metal • discos para ouvir nas férias
                        </strong>
                    </a>

                    <p>
                        Confira nossos discos recomendados,
                        bandas e novidades musicais.
                    </p>

                </article>

                <div class="portal97-publicidade">

                    <small>PUBLICIDADE</small>

                    <h2>SUPER PC 1997</h2>

                    <strong>PENTIUM 166 MHz</strong>

                    <p>16 MB RAM + HD 2 GB</p>
                    <p>Monitor CRT de 15 polegadas</p>

                    <a href="#" data-site="www.infoworld.net">
                        CLIQUE AQUI E CONFIRA!
                    </a>

                </div>

                <h3>Comunicados da V15</h3>

                <article>
                    <strong>Novos modems disponíveis!</strong>

                    <p>
                        Experimente conexões de até 56.000 bps
                        através de nosso acesso discado.
                    </p>
                </article>

            </main>

        </div>

        <footer class="portal97-rodape">

            <hr>

            <p>Você é o visitante número:</p>

            <div id="contadorVisitantes">
                000000
            </div>

            <p class="portal97-construcao">
                ⚠ SITE EM CONSTRUÇÃO ⚠
            </p>

            <p>
                Melhor visualizado em 800x600<br>
                Compatível com V15 Navigator 1.1
            </p>

            <small>
                Copyright © 1997 V15 Internet.<br>
                V15 Internet 1.1 Public Edition • Criação de Davi Afonso
            </small>

        </footer>

    </div>
`,

    "www.som97.net": `
            <h1>SOM 97</h1>

            <p>Pop, MPB, rock, rap, metal e música eletrônica.</p>

            <hr>

            <h2>Notícias musicais</h2>

            <p>
                A rádio do bairro abriu espaço para bandas de garagem. Grave duas músicas em fita cassete e leve à feira de domingo!
            </p>

            <h3>Discos recomendados</h3>

            <ul>
                <li>Powerslave - Iron Maiden</li>
                <li>Verde, Anil, Amarelo, Cor-de-Rosa e Carvão - Marisa Monte</li>
                <li>Sobrevivendo no Inferno - Racionais MC’s</li>
                <li>Homework - Daft Punk</li>
                <li>Spice - Spice Girls</li>
                <li>Acústico MTV - Titãs</li>
            </ul>

            <a href="#" data-site="www.v15.net">
                Voltar ao portal
            </a>
        `,

    "www.infoworld.net": `
            <h1>INFO WORLD</h1>

            <p>O futuro da informática está aqui.</p>

            <hr>

            <h2>Computador recomendado - 1997</h2>

            <ul>
                <li>Processador Pentium 166 MHz</li>
                <li>16 MB de memória RAM</li>
                <li>Disco rígido de 2 GB</li>
                <li>Monitor CRT de 15 polegadas</li>
                <li>Modem de 33.600 bps</li>
                <li>Microsoft Windows 95</li>
            </ul>

            <a href="#" data-site="www.v15.net">
                Voltar ao portal
            </a>
        `,

    "www.gazeta.net": `
            <h1>GAZETA DIGITAL</h1>

            <p>15 de dezembro de 1997</p>

            <hr>

            <h2>Internet conquista novos usuários</h2>

            <p>
                Cada vez mais famílias estão adquirindo
                computadores e descobrindo a rede mundial.
            </p>

            <h2>Esportes • final no sábado</h2>
            <p>Depois de um empate em 3 a 3, as equipes da Vila e do Centro decidem a copa de futsal às 16h no ginásio municipal.</p>

            <h2>Cultura • cinema na praça</h2>
            <p>Na sexta, um lençol vira tela na praça da estação. A sessão de De Volta para o Futuro começa às 19h. Leve uma cadeira!</p>
            <a href="#" data-site="www.videoclube.net">Confira outras fitas na locadora</a>

            <h2>Tecnologia nas escolas</h2>

            <p>
                Laboratórios de informática começam
                a transformar o ensino.
            </p>

            <a href="#" data-site="www.v15.net">
                Voltar ao portal
            </a>
        `,
  };

  function atualizarBotoes(ocupado = false) {
    voltar.disabled = !online || ocupado || posicao <= 0;

    avancar.disabled = !online || ocupado || posicao >= historico.length - 1;

    atualizar.disabled = !online || ocupado;
    inicio.disabled = !online || ocupado;
    ir.disabled = !online || ocupado;
  }

  function normalizarEndereco(url) {
    return url
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/\/+$/, "");
  }

  let visitas = 1247;

  function atualizarContadorVisitantes() {
    const contador = document.getElementById("contadorVisitantes");

    if (!contador) {
      return;
    }

    try {
      const salvo = localStorage.getItem("v15_visitas");

      if (salvo !== null) {
        const numero = Number(salvo);

        if (Number.isSafeInteger(numero) && numero >= 0) {
          visitas = numero;
        }
      }

      visitas++;

      localStorage.setItem("v15_visitas", String(visitas));
    } catch (erro) {
      // O contador continua funcionando em memória
      // caso o armazenamento local esteja indisponível.
    }

    contador.textContent = String(visitas).padStart(6, "0");
  }

  function navegar(url, registrar = true) {
    if (!online) {
      return;
    }

    clearInterval(carregamento);

    const site = normalizarEndereco(url) || "www.v15.net";

    endereco.value = "http://" + site;

    if (registrar && historico[posicao] !== site) {
      historico = historico.slice(0, posicao + 1);
      historico.push(site);

      posicao = historico.length - 1;
    }

    pagina.textContent = "Carregando documento...";

    status.textContent = "Conectando ao servidor...";

    progresso.value = 0;

    atualizarBotoes(true);

    let percentual = 0;

    // Simulação de uma página de 12 KB.
    const duracao = ((12000 * 8) / velocidadeModem) * 1000;

    carregamento = setInterval(function () {
      percentual += 10;

      progresso.value = percentual;

      status.textContent = "Recebendo dados... " + percentual + "%";

      if (percentual >= 100) {
        clearInterval(carregamento);

        const catalogoAtualizado = {
          ...sites,
          ...V15Sites,
        };

        if (Object.hasOwn(catalogoAtualizado, site)) {
          pagina.innerHTML = catalogoAtualizado[site];
          if (site === "www.mail.v15.net") {
            V15Mail.abrir();
          }

          if (site === "www.chat.v15.net") {
            V15Chat.abrir();
          }

          if (site === "www.downloads.v15.net") {
            V15Downloads.abrir(velocidadeModem);
          }

          if (site === "www.conta.v15.net") {
            V15Conta.abrir();
          }

          if (site === "www.v15.net") {
            atualizarContadorVisitantes();
          }

          status.textContent = "Documento carregado.";
        } else {
          pagina.innerHTML = `
                        <h1>Erro 404</h1>
                        <hr>
                        <p>Página não encontrada.</p>
                        <p>Verifique o endereço informado.</p>
                    `;

          status.textContent = "Erro ao carregar documento.";
        }

        atualizarBotoes();
      }
    }, duracao / 10);
  }

  document
    .getElementById("navFormulario")
    .addEventListener("submit", function (evento) {
      evento.preventDefault();

      if (!ir.disabled) {
        navegar(endereco.value);
      }
    });

  voltar.addEventListener("click", function () {
    if (posicao > 0) {
      posicao--;

      navegar(historico[posicao], false);
    }
  });

  avancar.addEventListener("click", function () {
    if (posicao < historico.length - 1) {
      posicao++;

      navegar(historico[posicao], false);
    }
  });

  atualizar.addEventListener("click", function () {
    navegar(historico[posicao], false);
  });

  inicio.addEventListener("click", function () {
    navegar("www.v15.net");
  });

  pagina.addEventListener("click", function (evento) {
    const link = evento.target.closest("[data-site]");

    if (link) {
      evento.preventDefault();

      navegar(link.dataset.site);
    }
  });

  const indiceBusca = [
    {
      url: "www.v15.net",
      titulo: "V15 Internet",
      descricao: "Portal oficial do provedor.",
      palavras: "internet modem conexão provedor",
    },
    {
      url: "www.som97.net",
      titulo: "Som 97",
      descricao: "Notícias musicais e discos recomendados.",
      palavras: "rock metal música bandas discos mpb rap pop eletrônica titãs maiden marisa monte daft punk racionais",
    },
    {
      url: "www.infoworld.net",
      titulo: "Info World",
      descricao: "Informática e tecnologia.",
      palavras: "computador informática tecnologia hardware",
    },
    {
      url: "www.gazeta.net",
      titulo: "Gazeta Digital",
      descricao: "Notícias e acontecimentos.",
      palavras: "jornal notícias cotidiano esportes futsal cultura cinema escolas",
    },
    {
      url: "www.microshop.net",
      titulo: "MicroShop",
      descricao: "Loja de computadores e acessórios.",
      palavras: "informática computador pentium loja modem",
    },
    {
      url: "www.fitamix.net",
      titulo: "Clube Fita Mix",
      descricao: "Seleção de músicas em fita cassete.",
      palavras: "rock metal música samba manguebeat axé rap maracatu elis regina black sabbath",
    },
    {
      url: "www.videoclube.net",
      titulo: "VideoClube",
      descricao: "Locadora de filmes VHS.",
      palavras: "filmes cinema vhs locadora rei leão animação comédia romance quatrilho jurassic park de volta para o futuro exterminador sintonia de amor esqueceram de mim",
    },
    {
      url: "www.linahome.net",
      titulo: "Homepage da Lina",
      descricao: "Página pessoal da Lina.",
      palavras: "lina pessoal fotografia baixo computadores",
    },
    {
      url: "www.gamezone.net",
      titulo: "GameZone",
      descricao: "Jogos de computador e notícias.",
      palavras: "jogos games doom quake diablo",
    },
    {
      url: "www.webbusca.net",
      titulo: "WebBusca",
      descricao: "Buscador da rede V15.",
      palavras: "busca pesquisa internet",
    },
    { url: "www.chat.v15.net", titulo: "V15 Chat", descricao: "Sete salas de bate-papo.", palavras: "geral música informática games cinema esportes amizades conversa" },
    { url: "www.mail.v15.net", titulo: "V15 Mail", descricao: "Correio eletrônico simulado.", palavras: "email e-mail mensagens" },
    { url: "www.downloads.v15.net", titulo: "Downloads", descricao: "Jogos, música e utilitários.", palavras: "doom quake winamp midi metal samba pop mapas dos papel de parede" },
    { url: "www.conta.v15.net", titulo: "Central do Assinante", descricao: "Consulte seu plano e histórico de conexão.", palavras: "conta custos telefone" },
  ];

  function normalizarBusca(texto) {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  pagina.addEventListener("submit", function (evento) {
    if (evento.target.id !== "webBuscaForm") {
      return;
    }

    evento.preventDefault();

    const termo = normalizarBusca(
      document.getElementById("webBuscaTermo").value.trim(),
    );

    const area = document.getElementById("webBuscaResultados");

    area.replaceChildren();

    if (termo === "") {
      area.textContent = "Informe um termo para pesquisar.";
      return;
    }

    const palavras = termo.split(/\s+/);

    const resultados = indiceBusca.filter(function (site) {
      const conteudo = normalizarBusca(
        site.url +
          " " +
          site.titulo +
          " " +
          site.descricao +
          " " +
          site.palavras,
      );

      return palavras.every(function (palavra) {
        return conteudo.includes(palavra);
      });
    });

    const resumo = document.createElement("p");

    resumo.textContent = resultados.length + " resultado(s) encontrado(s).";

    area.appendChild(resumo);

    resultados.forEach(function (site) {
      const artigo = document.createElement("article");

      const link = document.createElement("a");

      link.href = "#";
      link.dataset.site = site.url;
      link.textContent = site.titulo;

      const descricao = document.createElement("p");
      descricao.textContent = site.descricao;

      const endereco = document.createElement("small");
      endereco.textContent = "http://" + site.url;
      endereco.style.color = "#008000";

      artigo.append(link, descricao, endereco);

      area.appendChild(artigo);
    });
  });

  window.V15Navigator = {
    conectar: function (bps) {
      online = true;
      velocidadeModem = Number(bps) || 33600;

      historico = [];
      posicao = -1;

      navegador.hidden = false;

      navegar("www.v15.net");
    },

    desconectar: function () {
      online = false;

      clearInterval(carregamento);

      progresso.value = 0;

      pagina.textContent = "Sem conexão.";

      status.textContent = "Desconectado.";

      atualizarBotoes();

      navegador.hidden = true;
    },
  };
})();
