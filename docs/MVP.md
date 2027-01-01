# MVP — instagram-feed (alô, uai)

> Criado em 02/11/2026. Revisto em 03/11/2026, 15/11/2026, 16/11/2026 e 18/11/2026, nos ciclos do processo por repositório, e em 31/12/2026 (critério 9: Atende → Parcial; Resumo de 10 para 9 de 10; Finalizado: sim → não; critérios 11 e 12 com o estado da `master`, #117). Este arquivo é a fonte única do estado. Testado no Windows, com Node 24. Não houve teste com pessoas nem em aparelho real.

**Nível:** Estudo (N1). Os critérios 5 e 7 não se aplicam e saem da conta: 10 critérios.

**Resumo:** 9 de 10 aplicáveis atendidos em 31/12/2026: o critério 9 voltou a Parcial. Antes, 10 de 10. Estado em 15/11/2026: os critérios 3, 8 e 11 passaram a ter a evidência que a régua pede (teste no navegador, com axe, no CI). Em 16/11/2026, o critério 9 foi conferido contra os alertas abertos do Dependabot: todos cobertos pela ADR 0001.

**Finalizado:** não, desde 06/12/2026: o critério 9 voltou a Parcial, por alerta do Dependabot sem decisão. Antes, sim.

Em 03/11/2026 eram 8 de 10 (9 e 10 parciais). O resumo de antes dizia 9 de 12 e marcava segurança como "Atende", mas `backend/src/index.js` ainda tinha usuário e senha do Atlas.

Em 16/11/2026 (12h01), com os alertas do Dependabot ligados pelo responsável, a leitura deu 34 alertas abertos, todos no `instarocket/package-lock.json` e cobertos pela ADR 0001; o critério 9 seguiu em "Atende" até dezembro.

Em 18/11/2026 (19h54), a mesma leitura deu 33 alertas abertos, todos no `instarocket/package-lock.json` (7 críticos, 15 altos, 10 médios e 1 baixo), depois do #102 mesclado pelo responsável em 17/11/2026 (#113). O teste de navegador passou a aceitar outras portas por `E2E_API_PORT` e `E2E_WEB_PORT` (#112).

Todos os critérios aplicáveis atendem desde 15/11/2026. Os usuários antigos foram revogados (#85), e o app móvel foi congelado com o risco aceito (#88, ADR 0001). O site está no ar no Render.

Até 10/11/2026, os critérios 3 e 8 constavam como "Atende" só com testes no jsdom, sem o teste de navegador que a régua pede. Em 15/11/2026 essa evidência passou a existir.

## 1. Critérios

| # | Critério | Como verificar | Situação | Evidência | Data |
|---|---|---|---|---|---|
| 1 | Problema e público claros | Dá para explicar em uma frase | Atende: pessoas publicam fotos com legenda e curtem em um feed | `docs/PLANO-DE-ACAO.md` | 03/11/2026 |
| 2 | Hipótese a validar | Existe uma aposta escrita, com meta | Atende: seção 2; ainda sem validação com pessoas | Seção 2 | 03/11/2026 |
| 3 | Fluxo principal completo | Uma pessoa conclui sem ajuda | Atende: no navegador, o Playwright publica uma foto, vê a imagem no feed e curte; a curtida chega numa segunda página sem recarregar. Roda no job `e2e` do CI, contra a API em memória. O site está no ar desde 15/11/2026: <https://alo-uai-web.onrender.com> | `cd frontend && npm run test:e2e`: 2 passed em cada uma de 3 execuções seguidas. Prova de que o teste pega a quebra: trocar `socket.on("like"` por outro nome em `Feed.jsx` faz o teste falhar em "1 curtida" na segunda página | 15/11/2026 |
| 4 | Escopo enxuto | O que não entra está registrado | Atende | Seção 3 | 03/11/2026 |
| 5 | Medição de uso | A métrica principal é coletada | Não se aplica (N1) | — | 03/11/2026 |
| 6 | Falhas tratadas | Erro, vazio e carregamento têm resposta clara | Atende: feed vazio, sem conexão, erro do servidor com "Tentar novamente", curtida recusada (desfaz e avisa), upload inválido e tempo real desconectado ou sem conseguir conectar (aviso; ao reconectar, a primeira página se junta ao feed sem perder as páginas já carregadas) têm resposta e teste | `cd frontend && npm test`: 14 passed; `cd backend && npm test`: 5 passed | 15/11/2026 |
| 7 | Desempenho aceitável | LCP de até 2,5 s no celular | Não se aplica (N1) | — | 03/11/2026 |
| 8 | Acessibilidade básica | axe e teclado | Atende: axe (WCAG A e AA) sem violações no feed com uma foto real e na publicação, dentro do teste de navegador; o primeiro Tab mostra o contorno de foco de 3px. O axe achou o nome do link da marca sem o texto visível (WCAG 2.5.3), corrigido. O app não tem tema escuro | `npm run test:e2e` (funções `semViolacoes` e teste de teclado em `frontend/e2e/fluxo.e2e.js`) | 15/11/2026 |
| 9 | Segurança e conformidade | Riscos decididos | Parcial desde 06/12/2026: `gh api "repos/douglasabnovato/instagram-feed/dependabot/alerts?state=open&per_page=100"`, 31/12/2026: 64 abertos: 11 em `backend/`, 2 em `frontend/` e 51 em `instarocket/`, o app congelado pela [ADR 0001](adr/0001-congelar-instarocket.md). Os 13 da API e da web estão sem decisão, 12 de produção e 1 de desenvolvimento. A ADR contava 34 no app; confirmar os que chegaram depois é do responsável. Os da API e da web seguem abertos até os locks subirem. Antes, "Atende", em 18/11/2026: API e web sem alertas de produção; nenhuma URI com senha no código. Os usuários antigos do Atlas (com a senha no histórico) foram apagados pelo responsável em 15/11/2026 (#85). Os 33 alertas abertos do Dependabot em 18/11/2026 estão todos no `instarocket/package-lock.json` (7 críticos, 15 altos, 10 médios e 1 baixo), cobertos pela [ADR 0001](adr/0001-congelar-instarocket.md) (#88); eram 34 até o responsável mesclar o #102 em 17/11/2026. O app foi congelado por decisão do responsável e o risco foi aceito, porque nada dele vai para produção. Nenhum alerta em `backend/` nem em `frontend/` | `npm audit --omit=dev` em 18/11/2026: 0 em `backend/` e `frontend/`; `gh api "repos/douglasabnovato/instagram-feed/dependabot/alerts?state=open&per_page=100"` em 18/11/2026: 33, todos no `instarocket/package-lock.json`; #85 fechada em 15/11/2026; ADR 0001 (#113) | 18/11/2026 |
| 10 | Entrega confiável | CI verde antes de entrar na principal | Atende: ruleset `principal-protegida` ativo na `master` (exige PR, bloqueia force push e exclusão); o workflow `CI` roda nos PRs para `master` e `developer/**` | `gh api repos/douglasabnovato/instagram-feed/rulesets`; #86 | 10/11/2026 |
| 11 | Testes dos fluxos críticos | Testes automatizados no CI | Atende: 5 testes da API, 14 do web, 4 de navegador (job `e2e`, 2 deles em 375 px com toque) e 1 do app no CI, sem testes pulados. Com a #120, a #145 e a #146, passam a 17 do web e 7 de navegador; com a #148, a 7 da API e 9 de navegador (contados em 01/01/2027, no computador) | [run 53071900281](https://github.com/douglasabnovato/instagram-feed/actions/runs/53071900281) da `master` (PR #143) | 31/12/2026 |
| 12 | Documentação honesta | O README ensina a rodar, e os números estão certos | Atende: README com `npm run demo` e `npm run test:e2e` conferidos contra os `package.json`; traz o link publicado, conferido em 31/12/2026 (`curl`: site e `/health` com 200) | `Readme.md`, este arquivo | 31/12/2026 |

## 2. Hipótese (proposta)

Praticar upload e tempo real: publicar uma foto em até 3 passos e ver a curtida chegar sem recarregar.

## 3. Fora do MVP

Contas, comentários, seguidores e armazenamento permanente de imagens.

## 4. Tarefas

| # | Tarefa | Situação |
|---|---|---|
| 1 | Apagar o servidor antigo com a senha | Feito (#92) |
| 2 | "Tentar novamente", curtida que desfaz, "Carregar mais fotos" | Feito (#92) |
| 3 | CI nos PRs para a `developer` | Feito neste ciclo |
| 4 | Revogar o usuário antigo no Atlas | Feito em 15/11/2026 (#85) |
| 5 | Proteger a `master` | Feito (#86) |
| 6 | Republicar no Render | Feito em 15/11/2026 (#87) |
| 7 | App móvel e Dependabot | Congelado em 15/11/2026 (#88, ADR 0001); migração em #105 |
| 8 | Aviso de tempo real desconectado | Feito (#89) |
| 9 | Teste de navegador do fluxo, com axe | Feito (#90) |
| 10 | Apagar a identidade antiga sem uso | Feito (#91) |
| 11 | mongoose sem o alerta alto | Feito neste ciclo (mesma correção do #99) |
