# 🌐 V15 INTERNET — 1.1 PUBLIC EDITION

> O mundo está a uma ligação de distância!

![Versão](https://img.shields.io/badge/Vers%C3%A3o-1.1-blue)
![HTML](https://img.shields.io/badge/HTML-5-orange)
![CSS](https://img.shields.io/badge/CSS-3-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![Ambientação](https://img.shields.io/badge/Ambienta%C3%A7%C3%A3o-1997-green)

## 💾 Sobre o projeto

Resolvi programar por diversão e acabei voltando para dezembro de 1997.

A **V15 Internet** simula um provedor de internet discada dos anos 90. Você escolhe a velocidade do modem, ouve a discagem e torce para a linha não estar ocupada. Quando a conexão finalmente chega, dá para visitar homepages, entrar no bate-papo e acompanhar um download de 2,4 MB como se fosse a final da Copa.

E se a conexão cair do nada, pode ficar tranquilo. É uma funcionalidade mesmo.

## 🌍 Acesse a aplicação

**[📞 Conectar à V15 Internet](https://daviafons.github.io/V15-Internet/)**

Abra o link no navegador, escolha a velocidade do modem e clique em **Conectar**. Para ouvir a discagem, deixe a opção **Ativar som do modem** marcada.

> [!IMPORTANT]
> Use apenas credenciais fictícias. Experimente o usuário `viajante` e a senha `disquete97`. Nunca digite sua senha real.

Se a linha estiver ocupada ou a autenticação falhar, tente de novo.

## 🆕 Novidades da versão 1.1 — Public Edition

- **Som 97 e Clube Fita Mix** ganharam espaço para MPB, rap, pop, axé, rock e música eletrônica. E claro que ainda tem heavy metal. 🤘
- **VideoClube 97** ampliou as prateleiras com animações, comédias, romances e cinema brasileiro.
- **Gazeta Digital** agora cobre também a final do futsal e a sessão de cinema na praça.
- **Lina** é uma personagem fictícia que gosta de fotografia, toca baixo e acabou de colocar sua primeira homepage no ar.
- **V15 Chat** passou de cinco para sete salas. A antiga sala Rock virou Música, e chegaram Esportes e Amizades.
- **V15 Mail e Download Manager** ganharam novos contatos, mensagens, músicas em MIDI e mapas para Quake.
- **WebBusca** agora inclui os 14 destinos do catálogo, inclusive os serviços do provedor.
- **Discador** ganhou uma mensagem de boas-vindas com orientações para a primeira conexão.

## 📡 Funcionalidades

### Acesso discado

- Som do modem com opção de silenciar.
- Velocidades de 14.400, 28.800, 33.600 e 56.000 bps.
- Linha ocupada, servidor sem resposta, falhas de autenticação e quedas aleatórias.
- Cronômetro de conexão.

### V15 Navigator

- Navegador fictício com barra de endereço, histórico e botões de navegação.
- Tempo de carregamento proporcional à velocidade do modem.
- Portal do provedor, contador de visitas e sites com estética dos anos 90.
- Busca no catálogo interno pelo WebBusca, com ou sem acentos.

Para começar, procure por `música`, `cinema` ou `Lina` no WebBusca. Também dá para digitar `www.linahome.net` na barra de endereço do **V15 Navigator**.

### V15 Mail

- Caixa de entrada e pasta de mensagens enviadas.
- Composição de mensagens e catálogo de contatos fictícios.
- Recebimento de mensagens aleatórias.
- Armazenamento local das mensagens.

### V15 Chat

- Sete salas de bate-papo — **Geral, Música, Informática, Games, Cinema, Esportes e Amizades**.
- Participantes fictícios que entram e saem das salas.
- Conversas espontâneas e respostas automáticas.

### Download Manager

- Nove arquivos fictícios, entre jogos, músicas em MIDI, mapas e utilitários.
- Velocidade de transferência simulada, barra de progresso e estimativa de tempo restante.
- Pausa, retomada e cancelamento.
- Modo acelerado para quem já matou a saudade de esperar.
- Histórico de downloads.

### Central do Assinante

- Planos V15 Básico e V15 Ilimitado.
- Tarifação por tempo conectado, pulsos telefônicos e horários econômicos.
- Histórico de conexões e fatura mensal simulada.

## 🖥️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro (Vanilla JS)
- Web Audio API
- localStorage

A aplicação funciona inteiramente no navegador, sem frameworks, bibliotecas externas, banco de dados ou backend.

## 📱 Compatibilidade

A aplicação conta com uma folha de estilos para dispositivos móveis que preserva a aparência das janelas dos anos 90. Em telas pequenas, role a página após a conexão para encontrar o V15 Navigator abaixo do discador.

## 📂 Estrutura do projeto

```text
V15-Internet/
├── index.html
├── README.md
├── css/
│   ├── style.css
│   └── mobile.css
└── js/
    ├── modem.js
    ├── sites.js
    ├── mail.js
    ├── chat.js
    ├── downloads.js
    ├── conta.js
    ├── navegador.js
    └── script.js
```

## ⚙️ Executando localmente

Clone o repositório e entre na pasta do projeto.

```bash
git clone https://github.com/DaviAfons/V15-Internet.git
cd V15-Internet
```

Abra o arquivo `index.html` em um navegador moderno. Não é necessário instalar dependências nem compilar o projeto.

O projeto é compatível com o GitHub Pages. Para publicá-lo, mantenha `index.html` e as pastas `css/` e `js/` na raiz da pasta de publicação.

## 🎨 Inspirações

- Windows 95
- Netscape Navigator
- Outlook Express
- mIRC
- GeoCities
- Provedores de internet discada e portais brasileiros dos anos 90

## ⚠️ Simulação e privacidade

A V15 Internet é uma simulação recreativa. Nenhuma ligação telefônica é realizada, nenhum e-mail sai da aplicação, nenhum arquivo do catálogo é transferido de verdade e nenhuma cobrança é feita.

Os participantes do chat são fictícios. Os endereços do catálogo foram criados para uso dentro do V15 Navigator.

O navegador pode guardar mensagens, históricos de downloads e conexões, dados do plano e o contador de visitas em `localStorage`. Trocar o nome de usuário no discador não separa esses dados. Se estiver usando um computador compartilhado, evite incluir informações pessoais nas mensagens.

## 👨‍💻 Autor

**[Davi Afonso](https://github.com/DaviAfons)**

Desenvolvido por diversão, nostalgia e paixão pela computação.

---

<div align="center">

**V15 INTERNET SYSTEMS**

Copyright © 1997 — Edição fictícia

Melhor visualizado em 800 × 600.

📞 **ATENÇÃO! NÃO RETIRE O TELEFONE DO GANCHO DURANTE A CONEXÃO!**

`ATZ`

`OK`

`CONNECT 33600`

**Bem-vindo à Internet!**

</div>
