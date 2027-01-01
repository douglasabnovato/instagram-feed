> **Projeto de estudo.** Estado conferido em 31/12/2026: site e API no ar no Render (seção "Estado e próximos passos"). Detalhes em [docs/AVALIACAO.md](docs/AVALIACAO.md) e próximos passos em [docs/PLANO-ESTRATEGICO.md](docs/PLANO-ESTRATEGICO.md).

<p align="center">
  <img alt="alô, uai" src="./frontend/src/assets/logo.svg" width="72px">
</p>

<h1 align="center">alô, uai</h1>

<p align="center">Feed de fotos com prosa mineira: publique uma foto, conte o causo e veja as curtidas chegarem em tempo real.</p>

<p align="center">
  <img alt="Feed do alô, uai na web" src="./docs/imagens/feed-web.jpg" width="700px">
</p>

## Estado e próximos passos (revisto em 01/01/2027)

No ar em <https://alo-uai-web.onrender.com> (API: <https://alo-uai-api.onrender.com/health>), no plano gratuito do Render, com banco novo no MongoDB Atlas. Conferido com `curl` em 31/12/2026, 23h01: o site e o `/health` responderam 200; a API levou 21 s para acordar. Em 15/11/2026, uma publicação de teste apareceu no feed.

**O que foi feito**
- 01/01/2027: a API guarda a largura e a altura da foto, e o cartão já nasce na altura certa para foto em pé ou deitada. Publicação antiga, sem as medidas, continua com o lugar quadrado ([#148](https://github.com/douglasabnovato/instagram-feed/issues/148)).
- 31/12/2026: enquanto o feed carrega, aparece um cartão de espera ([#145](https://github.com/douglasabnovato/instagram-feed/issues/145)); quando a foto não está mais no servidor, um aviso ocupa o lugar dela ([#146](https://github.com/douglasabnovato/instagram-feed/issues/146)).
- 31/12/2026: a página pede o feed antes de baixar o JavaScript e reserva o lugar da foto, para o conteúdo chegar antes e não saltar ([#120](https://github.com/douglasabnovato/instagram-feed/issues/120); no site publicado, em rede lenta simulada, o LCP foi de 2,0 s, mas com a única foto do feed em 404, o que pode ter ajudado; falta medir com uma foto de verdade e com o Lighthouse).
- 31/12/2026: texto comprido não é mais cortado no cartão, com teste do feed e da publicação em 375 px, pelo toque ([#116](https://github.com/douglasabnovato/instagram-feed/issues/116), [PR #143](https://github.com/douglasabnovato/instagram-feed/pull/143)).
- 31/12/2026: o critério 9 do MVP voltou a Parcial, pelos alertas abertos da API e da web ([PR #142](https://github.com/douglasabnovato/instagram-feed/pull/142)).
- 19/11/2026: [#112](https://github.com/douglasabnovato/instagram-feed/issues/112) e [#113](https://github.com/douglasabnovato/instagram-feed/issues/113), dos itens de 18/11, entraram na `master` pelo [PR #115](https://github.com/douglasabnovato/instagram-feed/pull/115) (commit `96c8d00`, CI [run 44527877288](https://github.com/douglasabnovato/instagram-feed/actions/runs/44527877288) verde).
- 18/11/2026: alertas do Dependabot conferidos (19h54): 33 abertos, todos no `instarocket/package-lock.json`, cobertos pela [ADR 0001](docs/adr/0001-congelar-instarocket.md) ([#113](https://github.com/douglasabnovato/instagram-feed/issues/113)). O teste de navegador aceita outras portas ([#112](https://github.com/douglasabnovato/instagram-feed/issues/112)).
- 16/11/2026: alertas do Dependabot conferidos (12h01): 34 abertos, todos no `instarocket/package-lock.json`, o app congelado. A [ADR 0001](docs/adr/0001-congelar-instarocket.md) registra a mesma contagem e o risco aceito pelo responsável. Nenhum alerta em `backend/` nem em `frontend/`.
- 15/11/2026: usuários antigos do Atlas revogados ([#85](https://github.com/douglasabnovato/instagram-feed/issues/85)); app móvel congelado por decisão do responsável ([#88](https://github.com/douglasabnovato/instagram-feed/issues/88), [ADR 0001](docs/adr/0001-congelar-instarocket.md)).
- 15/11/2026: republicado no Render, com banco novo e usuário só deste app ([#87](https://github.com/douglasabnovato/instagram-feed/issues/87)).
- 15/11/2026: teste no navegador (Playwright) do fluxo publicar → ver no feed → curtir, com a curtida chegando numa segunda página e axe nas duas telas, num job `e2e` do CI ([#90](https://github.com/douglasabnovato/instagram-feed/issues/90)).
- 15/11/2026: aviso "Tempo real desconectado" e nova busca do feed ao reconectar ([#89](https://github.com/douglasabnovato/instagram-feed/issues/89)).
- 15/11/2026: imagens e ícones da identidade antiga apagados ([#91](https://github.com/douglasabnovato/instagram-feed/issues/91)).
- 10/11/2026: a `master` está protegida pelo ruleset `principal-protegida` ([#86](https://github.com/douglasabnovato/instagram-feed/issues/86)).
- Servidor antigo, que tinha a senha do banco, apagado do código; "Tentar novamente", curtida que desfaz e "Carregar mais fotos" ([#93](https://github.com/douglasabnovato/instagram-feed/pull/93)).

**O que queremos fazer**
- [#105](https://github.com/douglasabnovato/instagram-feed/issues/105) Migrar o app móvel para o Expo 57. O app está congelado desde 15/11/2026 ([ADR 0001](docs/adr/0001-congelar-instarocket.md)).
- [#119](https://github.com/douglasabnovato/instagram-feed/issues/119) Triar os alertas do Dependabot.
- [#120](https://github.com/douglasabnovato/instagram-feed/issues/120) Confirmar o LCP de até 2,5 s e o desempenho de 90 no Lighthouse.
- [#121](https://github.com/douglasabnovato/instagram-feed/issues/121) Decidir o `instarocket/`: migrar os testes para o jest 30 ou tirar a pasta do escopo.

**Onde está a documentação**
- Estado e critérios: [docs/MVP.md](docs/MVP.md).
- Plano do ciclo: [docs/PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md), seção "Ciclo de 15/11/2026".

## 🧠 O que aprendi

> Proposta de 01/11/2026, escrita a partir do código e das dependências. Ajuste com a sua experiência.

- Publicar imagens com Multer e processá-las com Sharp.
- Atualizar o feed em tempo real com Socket.IO.
- Modelar dados com Mongoose e validar entradas com Zod.
- Proteger uma demonstração pública com limite de requisições.

## 🌐 Publicação

- Site: <https://alo-uai-web.onrender.com>. API: <https://alo-uai-api.onrender.com/health>. Publicados pelo `render.yaml` (Blueprint) em 15/11/2026, com usuário de banco só deste app (`readWrite` no banco `alo_uai`).
- Passo a passo do deploy: [docs/DEPLOY.md](docs/DEPLOY.md). O app React Native (`instarocket/`, nome técnico da pasta) não é publicado.
- Limites do plano gratuito: a API dorme após 15 min sem acesso (cerca de 1 min para acordar) e as imagens enviadas ficam em disco temporário.
- Demonstração pública: não envie fotos de pessoas nem dados pessoais.

## 💻 Sobre o projeto

O alô, uai é um feed de fotos com identidade própria, inspirado no jeito mineiro de puxar conversa. Nasceu como estudo de um feed social (backend, web e mobile) e foi revisado para servir de demonstração pública.

**O que demonstra**

| Funcionalidade | Como foi feita |
|---|---|
| Publicar foto com nome, local, causo e hashtags | Upload multipart (multer), tipo validado pelo conteúdo, até 5 MB, redimensionamento com sharp |
| Curtidas e novos posts em tempo real | Socket.IO: o feed atualiza sem recarregar, em todas as abas abertas |
| Feed paginado do mais recente | MongoDB com índice em `createdAt` e cursor `before` |
| Identidade visual própria | Paleta creme, café, terracota, milho e serra; símbolo em SVG original; ícones próprios |
| Avatar com iniciais, tempo relativo e hashtags em chips | Funções puras em `frontend/src/lib/format.js`, cobertas por testes |
| Acessibilidade | Contraste AA, foco visível, textos alternativos, `aria-live` nas curtidas, movimento reduzido respeitado |
| Proteção de demonstração | Limite de publicações e curtidas por IP, aviso de "não envie fotos de pessoas" |

- [x] Configuração de ambiente
- [x] Backend (API + tempo real)
- [x] Interface web com identidade própria
- [x] App mobile: congelado (React Native CLI 0.61)
- [x] Hospedagem gratuita: web e API no Render

## 🎨 Layout

<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="Nova publicação no computador: o espaço da foto e os campos nome, lugar, causo e hashtags" src="./docs/imagens/publicar-computador-2026-12-26.jpg" width="480px">
  <img alt="Nova publicação no celular, a 375 px, com os mesmos campos vazios" src="./docs/imagens/publicar-celular-2026-12-26.jpg" width="220px">
  <img alt="Feed no celular, com uma foto e as curtidas" src="./docs/imagens/feed-mobile.jpg" width="220px">
</p>

*Nova publicação: site no ar em 26/12/2026; nada foi enviado. O feed, aqui e no topo, é de setembro de 2026: no plano gratuito, as fotos enviadas somem quando o servidor reinicia.*

**Paleta**

| Token | Cor | Uso |
|---|---|---|
| `--creme` | `#FBF6EE` | Fundo |
| `--cafe` | `#3B2417` | Texto e marca |
| `--terracota` / `--terracota-forte` | `#C8553D` / `#A8432F` | Símbolo / botões (contraste 5,98:1) |
| `--milho` | `#F2C14E` | Destaques e anel do avatar |
| `--serra` | `#2F6B4F` | Hashtags e foco |

## 🚧 Construindo o projeto 

O objetivo é anotar informações que julguei importantes que aconteceram durante a construção do projeto.

#### Ambiente de desenvolvimento

- [x] 1.1. NodeJS - `https://nodejs.org/en/` : versão LTS: v12.18.3 - `node -v`;
- [x] 1.2. package manager - Chocolatey é para o ambiente windows
- [x] 1.3. gerenciador de pacotes 
- [x] 1.3.1. npm : `npm -v`
- [x] 1.3.2. Yarn : `https://yarnpkg.com/` : versão LTS: v1.21.1 - `yarn -v`
- [x] 1.4. Editor : VSCode 
- [x] 1.5. Extensões e Plugins
- [x] 1.5.1. Tema: `dracula`
- [x] 1.5.2. `rocketseat react native`
- [x] 1.5.3. `rocketseat reactjs`
- [x] 1.5.4. `Material icon theme`
- [x] 1.5.5. fonte `fira code`
- [x] 1.6. Sketch cloud - desenhar a aplicação (layout original, substituído pela identidade do alô, uai)

#### Criando a base de dados da aplicação - BACKEND 

- [x] 2.1. Empresas que estão utilizando essa tecnologia React, React Native, Nodejs: NetFlix, Trello, PayPal, Linkedin, Uber, NASA, Medium
- [x] 2.2. backend da aplicação utilizando nodejs
- [x] 2.3. api rest: serviços que não possuem funcionalidades de view
- [x] 2.4. nova pasta : backend - `yarn init -y` : cria arquivo `package.json` : guarda os registros das dependências do nosso projeto
- [x] 2.5. instalar dependência Express : `yarn add express`
- [x] 2.5.1. `yarn.lock`: arquivo de logs
- [x] 2.5.2. scripts : dev : `node src/index.js` >> `http://localhost:3333/` : PORTA DO backend
- [x] 2.5.3. Nodemon : `yarn add nodemon -D` - script dev no package.json - `yarn dev` : atualiza o servidor a cada mudança - `scripts : dev : nodemon src/index.js`
- [x] 2.5.4. rodar a aplicação: `yarn dev` ou `npm run dev`
- [x] 2.6.1. MongoDB Atlas - bd não relacional online: `https://www.mongodb.com/cloud/atlas`
- [x] 2.6.2. criar um cluster >> connect >> Your Application >> copy na string de acesso
- [x] 2.6.3. criar db access >> alterar informações na string de acesso
- [x] 2.6.4. criar network access >> add ip address
- [x] 2.7. mongoose : `yarn add mongoose`
- [x] 2.7.1. mongoose.connect no index.js
- [x] 2.8. Api Rest
- [x] 2.8.1. arquivo `routes.js`
- [x] 2.8.2. criar pastas : src : models, controllers, config
- [x] 2.9. Models
- [x] 2.9.1. Post.js
- [x] 2.10. Config
- [x] 2.10.1. upload.js
- [x] 2.11. Controllers 
- [x] 2.11.1. LikeController.js
- [x] 2.11.2. PostController.js
- [x] 2.12. Insomnia : Instalar e criar uma workspace
- [x] 2.13. Multer : `yarn add multer`
- [x] 2.13.1. path : biblioteca que formata caminho de arquivos
- [x] 2.13.2. upload de imagens no diretório do projeto - multer.diskStorage
- [x] 2.13.3. upload de imagem na base de dados
- [x] 2.13.4. listando os posts na api rest
- [x] 2.13.5. dar like : `http://localhost:3333/posts/5d03fa4f261c3d2928c817bb/like`
- [x] 2.13.6. redimensionar imagens: dimensões menores, qualidade menores.
- [x] 2.13.7. instalar sharp: manipular imagens dentro da aplicação - `yarn add sharp`
- [x] 2.13.8. insomnia - post >> create >> `http://localhost:3333/posts`
- [x] 2.13.9. deletar a imagem original : `fs.unlinkSync`
- [x] 2.13.10. path : endereço da imagem : `http://localhost:3333/files/OmniStack.png`
- [x] 2.13.11. transformando png em jpg - `http://localhost:3333/files/OmniStack.jpg`
- [x] 2.14. cors : `yarn add cors` : permitir acessibilidade mesmo em domínios diferentes
- [x] 2.15. real time : biblioteca **socket.io**  : `yarn add socket.io`
- [x] 2.15.1. `socket.io` : server = http e io demais : possibilitam acessar a aplicação de diferentes protocolos, ou seja, que nosso backend seja visualizado pelo frontend.
- [x] 2.16. Revisão:
- [x] 2.16.1. `index.js`:entrada da nossa aplicação- importação das dependências, conexão com banco de dados, divisão do servidor para http e socket.io, o cors permitindo acesso por todos protocolos, rotas para arquivos físicos e estáticos
- [x] 2.16.2. `routes.js`: rotas get e post, rotas para realizar likes
- [x] 2.16.3. controllers: LikeController e PostController fazendo nossa regra de negócios.
- [x] 2.16.4. Model Post: uma representação da tabela no banco de dados.
- [x] 2.16.5. config `upload.js` : determinado o local para armazenar os arquvios de upload
- [x] 2.16.6. libs express mongo multer sharp 

#### Construindo a interface web - FRONTEND web

- [x] 3.1. rodar a aplicação backend: `yarn dev` em `http://localhost:3333/`
- [x] 3.1.1. criando a aplicação em reactjs: `npx create-react-app frontend`
- [x] 3.1.2. rodar a aplicação frontend: `yarn start` em `http://localhost:3000/`
- [x] 3.2. Adicionar rotas com Router: `yarn add react-router-dom` 
- [x] 3.3. Biblioteca axios: `yarn add axios`, para tratar requisições
- [x] 3.4. Pontos importantes desse projeto
- [x] 3.4.1. componentes em formato de função
- [x] 3.4.2. componentes em formato de classe
- [x] 3.5. Link é o componente react que funciona como o `<a>` do html mais poderoso
- [x] 3.6. warning: a api que criamos não está retornando as imagens no post
- [x] 3.7. tratando o formulário de um novo posto em `New.js`
- [x] 3.8. like
- [x] 3.9. real time : socket.io : `yarn add socket.io-client`
- [x] revisado o funcionamento do frontend web
- [x] gerar favicon personalizado

#### Desenvolvendo o app - FRONTEND mobile 

- [x] Para configurarmos o ambiente de desenvolvimento, seguir orientações conforme detalhes no link `https://docs.rocketseat.dev/ambiente-react-native/android/windows` 
- [x] Chocolatey
- [x] Node, Python2 e a JDK8
- [x] CLI (Command Line Interface) do React Native
- [x] SDK do android
- [x] genymotion + virtualbox
- [x] criar o projeto mobile : `react-native init instarocket`
- [x] rodar a aplicação com o emulador aberto : `react-native run-android`
- [x] nas próximas vezes : `react-native start`
- [x] biblioteca para navegação: `yarn add reat-navigation react-native-gesture-handler`
- [x] link nativo: `react-native link react-native-gesture-handler`
- [x] arquivo `routes.js`
- [x] Navegação New e Feed
- [x] estilização do front New e Feed
- [x] socket.io-client - realtime: `yarn add socket.io-client`
- [x] criar novo post
- [x] camera e galeria de fotos: `yarn add react-native-image-picker`
- [x] link nativo: `react-native link react-native-image-picker`
- [x] ir ao docs de permissão e copiar e colar trecho de ios e android.

#### Funcionalidades Avançadas

- backend: yarn add eslint -D
- frontend web: yarn add styled-components
- frontend web: react-hooks escrever componentes em formato de funções
- bd: trocar mongodb, um banco não relacional, para um banco relacional, como o sql com sequelize.
- dribbble e sketch: inspirações templates de layout
- recriar layout
- typescript
- redux e contextAPI
- graphGH
- permitir escalabilidade 
- testes automatizados
- fluxo de deploy manual e automatizar
- capturar erros em desenvolvimento e em produção

## 🛠 Tecnologias

As seguintes ferramentas foram usadas na construção do projeto:

- [Css][css]: posicionamento, dimensionamento e muito mais
- [Javascript][javascript]
- [HTML][html]: estrutura e efeitos 
- [React][reactjs]: os fundamentos, como state, props, components, ciclo de vida.
- [Git][git]
- [Github][github] 
- [Yarn][yarn]
- [Node.js][nodejs]
- [React Native][reactnative]
- [Render](https://render.com/) + [MongoDB Atlas](https://www.mongodb.com/atlas) (hospedagem gratuita atual; a versão original usava o Zeit Now)

## 🚀 Como executar o projeto

Partes: **backend** (API + tempo real), **frontend** (web) e **instarocket** (app React Native, congelado; o nome da pasta ficou por estar amarrado ao projeto nativo).

```bash
# Backend (http://localhost:3333) — MongoDB local (mongod) ou Atlas M0
cd backend && cp .env.example .env   # preencha MONGODB_URI
npm install && npm run dev
npm test

# Frontend web (http://localhost:5173)
cd frontend && cp .env.example .env
npm install && npm run dev
npm test

# Sem banco: API de demonstração em memória (as publicações somem ao parar)
cd backend && npm run demo

# Teste no navegador, num terminal novo na raiz do repositório (sobe a API de demonstração e o web sozinho)
cd frontend && npx playwright install chromium
npm run test:e2e

# Com as portas 3333 ou 5173 ocupadas: escolha outras para a API e o web do teste (bash ou Git Bash)
E2E_API_PORT=4140 E2E_WEB_PORT=4141 npm run test:e2e
# No PowerShell: $env:E2E_API_PORT=4140; $env:E2E_WEB_PORT=4141; npm run test:e2e
```

Fora do CI, o teste reaproveita um servidor que já responda nessas portas. Se a API normal (`npm run dev`) estiver ligada na 3333, desligue-a ou use `E2E_API_PORT`, para o teste usar a API de demonstração em memória.

App: **congelado** desde 15/11/2026 ([ADR 0001](docs/adr/0001-congelar-instarocket.md)). Ele não recebe atualização e tem alertas de segurança conhecidos. A migração está na issue #105. Para rodar mesmo assim, ajuste o endereço em `instarocket/src/config.js` e rode `npx react-native run-android` (não validado).

App móvel: React Native CLI 0.61, sem Expo. O CI instala com `legacy-peer-deps` e roda os testes; não compila Android nem iOS.


### Versão 2.0 (revisão de qualidade)

- [x] Conexão do MongoDB lida do `.env` (o arquivo antigo com a senha só saiu em 03/11/2026; a senha segue no histórico do Git)
- [x] Upload seguro: tipo validado pelo conteúdo, até 5 MB, nome aleatório, rotação corrigida
- [x] Feed ordenado do mais recente (o campo `createAt` não existia) e paginado
- [x] Curtida atômica; post inexistente não derruba a API
- [x] Web em Vite 8 + React 18 com estados de carregando, vazio e erro; acessível (WCAG AA)
- [x] App: corrigidos os bugs de JS (feed apagado a cada curtida, campos que gravavam sempre o autor, API antiga do image-picker)
- [x] Testes automatizados na API e no web

### Versão 2.1 (identidade própria)

- [x] Novo nome e marca: **alô, uai** (a versão anterior imitava o nome e o logo de uma rede social)
- [x] Símbolo, favicon e ícones próprios em SVG; paleta e tipografia novas
- [x] Avatar com iniciais, tempo relativo, hashtags em chips e animação de curtida
- [x] Aviso de demonstração pública no rodapé e no formulário

### Ciclo de 03/11/2026

- [x] Apagado o servidor antigo (`backend/src/index.js` e arquivos ligados), que ainda tinha a senha do Atlas, e o código antigo do CRA no web
- [x] Feed: botão "Tentar novamente" quando a carga falha e "Carregar mais fotos" (paginação por data)
- [x] Curtida que falha desfaz o coração e avisa
- [x] CI também nos PRs para `developer/**`

### Ciclo de 15/11/2026

- [x] Teste no navegador do fluxo publicar → feed → curtida em tempo real, com axe, no CI
- [x] Aviso de tempo real desconectado e reconexão
- [x] Identidade antiga sem uso apagada

### Próximos passos

- Migrar o app móvel para o Expo 57 (#105). Revogar o usuário antigo (#85), republicar no Render (#87) e decidir o app móvel (#88) foram feitos em 15/11/2026.

As issues abertas têm os critérios de cada item.

Detalhes em [docs/ANALISE.md](docs/ANALISE.md), [docs/ARQUITETURA.md](docs/ARQUITETURA.md) e [docs/PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md).

## 📝 Licença

Este projeto está sob a licença MIT.

---

Feito com ❤️ por Douglas A B Novato 👋🏽 [Entre em contato!](https://www.linkedin.com/in/douglasabnovato/)

[git]: https://git-scm.com/doc
[github]: https://docs.github.com/en
[nodejs]: https://nodejs.org/
[typescript]: https://www.typescriptlang.org/
[expo]: https://expo.io/
[reactjs]: https://reactjs.org
[rn]: https://facebook.github.io/react-native/
[yarn]: https://yarnpkg.com/
[vscode]: https://code.visualstudio.com/
[vceditconfig]: https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig
[license]: https://opensource.org/licenses/MIT
[vceslint]: https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint
[prettier]: https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode
[rs]: https://rocketseat.com.br 
[css]: https://developer.mozilla.org/en-US/docs/Web/CSS 
[html]: https://developer.mozilla.org/en-US/docs/Web/HTML
[javascript]: https://developer.mozilla.org/en-US/docs/Web/JavaScript 
[reactnative]: https://reactnative.dev/

Origem: projeto de estudo de feed de fotos da Semana Omnistack 7 ([Rocketseat](https://www.rocketseat.com.br/)), reescrito com identidade própria.
