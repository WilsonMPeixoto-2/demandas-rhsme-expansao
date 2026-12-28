# Handoff Operacional — Central de Demandas CTRH

**27/12/2026 — Radix e portais:** [registro da correção](maintenance/RADIX_PORTAIS_FOCO_2026-12-27.md). A composição React corrige as regressões do lote Radix retido; normalização de inputs evita confirmação indevida, e callbacks de foco preservam o acionador inclusive após remonte.

**27/12/2026 — manutenção focal de cache:** [registro do lote](maintenance/DEPENDENCIAS_2026-12-27.md). TanStack Query, Devtools e plugin ESLint alinhados em 5.108.11. Radix mantido nas versões anteriores, diante de falha em teste de sobreposição e instabilidade de execução.

**25/12/2026 — continuação de lotes isolados:** [registro dos lotes](maintenance/DEPENDENCIAS_2026-12-25_CONTINUACAO.md), último candidato docgen-security (audit zero; override restrito ao Storybook). Candidatos técnicos, sem merge/deploy; homologação e decisões pendentes.






**25/12/2026 — candidato de manutenção de desenvolvimento:** [registro do lote](maintenance/DEPENDENCIAS_2026-12-25.md), base main `d1498d6`, 14 dependências diretas atualizadas e transitivos de segurança. Gates locais de lógica e build aprovados; segurança residual de ExcelJS/unzipper e glob/minimatch, homologação remota pendente. Sem merge/deploy. Próximos lotes de SDK/cache/tabela/formulário/navegação/UI devem ser isolados; preservar decisões existentes.

Atualizado em: **29 de novembro de 2026 — candidato abrangente de manutenção, sem declaração de publicação.** Os estados de GitHub, Vercel e Supabase registrados abaixo são fotografias datadas, não indicadores em tempo real; devem ser reconferidos antes de qualquer intervenção.

**Retomada de manutenção autorizada (29/11/2026, noite):** base `8d129180422336c50a24483327d832d133594de5`, produção READY; #246–#248 integrados. Knip 6.49.0 passou no sandbox de 8 GB (678 assinaturas, 213 atestações, diagnóstico, 379 testes), mas voltou a falhar na CI em `npm audit signatures` com resposta não JSON de OXC 0.160.0. Mantém-se 6.48.0 nesta branch; #249 é independente. ESLint 10/@eslint/js 10 e TS 7 continuam bloqueados por peers oficiais. **CLI 3.4.0:** atualização isolada do gate efêmero, autorizada expressamente. Changelog oficial v3 de 04/11/2026 e release 24/11/2026: comandos de banco locais por padrão; `--remote` seleciona remoto; TOML existente preservado. O projeto já contém `project_id` e `[local_smtp]`. Binário instalado e `--help` de db start/migration up/db reset/stop verificados. Remove flags `--local` de migration up e db reset, fixa CLI 3.4.0, preserva todas as fixtures, asserts RLS/RPC, --no-seed e --no-backup. Nenhuma mutação remota. A branch anterior #250 incluía Knip em ancestral e é substituída para não acoplar as atualizações. Exige replay completo e CI no SHA próprio; rollback por revert dos YAML/docs; se falhar considerar v2.stable 2.122.1. Fontes: https://supabase.com/changelog/supabase-cli-v3 e https://github.com/supabase/cli/releases/tag/v3.4.0.

## Ateliê visual e tipografia — 01/12/2026

O responsável pelo produto autorizou iniciar o aproveitamento tecnológico pelo polimento visual e tipográfico de todas as telas, com expansão do Storybook e dados fictícios. Base comprovada `d1498d630f827712933cdf6a22254e9ef9d3234c`, produção READY antes da intervenção. Primeira entrega para homologação: laboratório de telas reais e comparativo atual/polido, 96 demandas/192 históricos/quatro perfis sintéticos em memória, nenhuma carga no banco institucional, CSS candidato restrito às histórias. Identificada discrepância Inter/Inter Variable e conexão própria da lixeira; o candidato utiliza a fonte variável e corrige a injeção de repositório com regressão RED/GREEN. Telemetria desativada apenas na bancada. Painel financeiro ilustrativo independente não constitui módulo ou alteração de dados. Marca oficial, login canônico e semântica operacional preservados; publicação da UI operacional exige homologação específica. Consultar `docs/design/STORYBOOK_CTRH_INTEGRACAO_REAL.md`. Validação local: 19 cenários de navegador aprovados, sem solicitações externas, sem erros de console ou overflow global. Auditoria npm de 01/12 identificou advisory crítico novo de desenvolvimento cross-spawn (GHSA-ghv9-86vm-4v8m, execução de batch no Windows); produção auditada sem vulnerabilidades. O gate integral permanece bloqueado até manutenção independente. Não integrar ou publicar em produção o candidato. Próxima etapa: revisar capturas e aprovar composição antes de levar o CSS candidato ao runtime. Demais itens da auditoria permanecem no backlog.

## Rodada de manutenção de 29/11/2026 — candidato abrangente de atualizações compatíveis

**Autorização de escopo:** responsável pelo produto determinou em 29/11/2026 nova consulta das versões disponíveis, testes novos e atualização de tudo que se demonstrar seguro, sem limitar a rodada a PRs antigos. Este checkpoint registra candidato de manutenção, não homologação ou publicação. Base `5e89a5da692e0b7b919604e73da23567762472c8`, clone integral limpo, Node 24.22.3/npm 11.19.1. Consulta direta de todos os pacotes ao npm. O lote de 25 atualizações patch/minor é um ensaio integrado da pilha, sem mudança em código de produto, banco, dados, regras, layout, migrations, RLS ou infraestrutura de produção. A integração permanece sujeita aos gates e à homologação aplicável.

**Versões:** resolvers 7.0.9, Supabase JS 2.119.2, TanStack Query/Devtools/plugin ESLint 5.108.4 (alinhados), Speed Insights 2.1.1, Motion 14.14.0, React Hook Form 7.92.0, React Router 8.5.3, axe Playwright 4.14.1, Playwright 1.65.1, Storybook e 3 complementos 10.6.9, user-event 14.6.13, tipos Node 26.6.11 e React 19.3.3 (mesmas linhas atuais), plugin React Vite 6.3.0, Vitest/coverage 5.1.2, fast-check 4.11.0, Knip 6.49.0 (ensaio inicial; revisão abaixo), typescript-eslint 8.74.0, Vite 8.4.0. Sem novas dependências diretas ou flags de resolução forçada. ESLint 10/@eslint/js 10 e TypeScript 7 permanecem incompatíveis com peers oficiais; JSDOM 31 e jest-dom 8 são experimentos de major independentes.

**Evidência local:** lockfile regenerado por npm, npm ci normal, npm ls depth 0, `npm run check` (auditoria high, assinaturas, compatibilidade, documentação, lint, cobertura, build, budget, inspeção pública, exclusão de Devtools) e Knip diagnóstico passaram. Audit geral 4 moderadas (glob/minimatch em Storybook), zero altas/críticas; audit de produção zero. Cobertura de linhas 82,33%. Primeira execução Playwright bloqueada antes de executar o fluxo por bibliotecas nativas ausentes na VM Amazon Linux (56 falhas de launch, não regressões demonstradas); dependências do SO instaladas isoladamente e nova execução iniciada. Gates remotos e Preview são exigidos no SHA deste candidato. Não há evidência de homologação ainda. Manifesto `b04202408878478c16e9bc8f70ca6d11cf809c33`, lockfile `f71edcc703be0806d8bd34678344f548bec9c669` são idênticos aos ensaiados. Rollback por revert do pacote de manifesto/lockfile em conjunto. Não usar `npm audit fix --force`; sem autofix Knip. O PR coordenado #245 e os PRs anteriores são preservados como evidência e não devem ser mesclados por cima sem reconciliação.

**Revisão do candidato:** Knip 6.49.0 foi substituído por 6.48.0, pois duas execuções de CI falharam em `npm audit signatures` no endpoint de atestações de `@oxc-parser/binding-linux-x64-gnu@0.160.0` (retorno não JSON, `FETCH_ERROR`). A alteração mantém 25 atualizações e não relaxa a auditoria. A versão 6.48.0 usa OXC 0.156.x. O Playwright local, após instalar as bibliotecas do sistema, apresentou 4 aprovações e 52 falhas. O cenário `modal-layering` na main original reproduziu exatamente a falha de login com os campos vazios e a ausência do botão Sair no mesmo sandbox; não se atribui essa falha específica ao diff. O gate remoto de navegador continua necessário para validar o lote. Manifesto revisado `ffd9ce0fb66af9bce38f16891d7ff92e09db5a27`, lockfile `fa6dfeb73dc6fcffb550312f12209d63ccc73b05`. A tentativa inicial fica preservada como histórico; nenhuma aprovação de CI do SHA anterior substitui a do novo SHA.

**Publicação comprovada do lote principal (29/11/2026):** PR #246 integrado com commit `085a81ef4ffe78e21f6fdbaef40cb4a0c66adfa9`, todos os quatro workflows aprovados, 379/379 testes Vitest e 56/56 Playwright, assinaturas 686, Vercel Production `dpl_zyWy18HFokmna5BGaBcLv8ZuQYBV` READY no mesmo SHA e alias oficial, HTTP 200. A publicação não altera regras, layout ou dados. PR #247 é candidato separado de ambiente de testes, não declarado publicado neste checkpoint.

**Manutenção independente de CI:** checkout, setup-node e upload-artifact nas duas rotinas visuais são alinhados às majors v7 já empregadas pelos demais workflows do CTRH; versão atual consultada nas releases oficiais em 29/11 (checkout v7.0.1, setup-node v7.1.0, upload-artifact v7.0.2). O setup-cli é atualizado de v3.1.0 para v3.2.0 sem mudar a versão fixada do CLI 2.116.0, a verificação da versão ou a cadeia SQL. A versão npm do CLI 3.4.0 constitui major independente não ensaiada e permanece excluída. Não mudar retenção, permissões, triggers ou asserts. Exige gates visuais, de integridade de design e replay local de migrations no novo SHA antes da integração. Rollback por revert das alterações YAML. Sem intervenção no Supabase institucional.

**Experimento independente de ambiente de testes (29/11):** JSDOM 30.1.3 → 31.0.1 e @testing-library/jest-dom 7.0.1 → 8.0.0. Validação primeiro na base original, depois na base atualizada do PR #246: em ambas, 84 arquivos/379 testes aprovados e build concluído, sem mudar código ou testes. No candidato combinado, instalação limpa, audit high (4 moderadas, nenhuma alta/crítica), 677 assinaturas verificadas, lint, documentação, bundle e exclusão de Devtools aprovados; Knip diagnóstico. Hashes do manifesto `fd4e58749febd593c75d1f833a1274042a633d8d` e lockfile `d92d202b8bf79d07c64120b8ed4ee142e8bbba7b`. Gate remoto integral e Preview ainda necessários. Atualizações de tooling de teste sem mudança de runtime ou dados. Revert conjunto de manifesto e lockfile.

## Publicação concluída — atualização final de dependência (05/11/2026)

**GitHub:** PR [#231](https://github.com/WilsonMPeixoto-2/demandas-rhsme-expansao/pull/231) integrado à `main` no commit `9cc11ae1bda0c1d57ab3e1845a477907899bf9fb`, após aprovação dos quatro workflows remotos (Dependency health, Storybook, CodeQL e fidelidade do login monumental). A atualização direta de `@hookform/resolvers` 6.0.2 → 7.0.2 foi validada por instalação limpa, 379 testes Vitest em 84 arquivos, 56 Playwright desktop/mobile, build, lint, auditoria e proteção do bundle. `package.json` e `package-lock.json` correspondem aos arquivos ensaiados. Nenhuma mudança de lógica de formulários, dados, regras, permissões, imagem ou configuração de Supabase.

**Production:** deployment Vercel `dpl_mDLNJqYVVKqX6xvcMgNg87edFGd8` confirmado `READY`, com SHA `9cc11ae1bda0c1d57ab3e1845a477907899bf9fb` e alias oficial `demandas-rhsme-expansao.vercel.app`. Requisição independente ao domínio oficial retornou HTTP 200. Isso comprova deploy e acesso ao HTML da aplicação, não uma autenticação real com credenciais institucionais.

**Pendência externa única da atualização npm existente:** PR #226 continua aberto sem merge: ESLint 10.14.0 não satisfaz o peer de `eslint-plugin-jsx-a11y@6.10.2`, cujo `latest` público ainda suporta ESLint até 9. Não forçar resolução nem remover validações de acessibilidade. TypeScript 7 é mudança independente que também aguarda compatibilidade oficial do ecossistema; nenhuma delas constitui falha do CTRH publicado.

**Acompanhamento do legado:** para o próximo lote estimado em até 400 demandas, aguardar os arquivos de origem e seu manifesto antes de alterar importadores ou dados. O PR histórico #147 foi encerrado sem merge e o PR visual #221 foi encerrado após substituição pelos PRs homologados #222/#223. O PR documental #229 foi integrado em Production no commit `9b1c3363279d26cc1c42bc6c9875b4c4e33fafa5`. Nenhum dado histórico foi sobrescrito nesta manutenção.

**Reversão:** se regressão específica da atualização de resolvers for comprovada, reverter o merge #231 com seu manifesto e lockfile, executar o gate integral e publicar por fluxo normal. O checkpoint de ensaio abaixo é histórico e não significa que a publicação permaneça pendente.

## Teste isolado de @hookform/resolvers 7 — 05/11/2026

**Estado na abertura:** após a integração do PR #229 (`9b1c3363279d26cc1c42bc6c9875b4c4e33fafa5`), foi iniciado pacote independente para avaliar exclusivamente `@hookform/resolvers` 6.0.2 → 7.0.2. O código operacional, modelos Zod, permissões, RLS e dados não foram alterados. A alteração do pacote e do lockfile foi feita em branch própria, não diretamente na `main`.

**Compatibilidade:** registro npm 7.0.2 declara peers compatíveis com `react-hook-form@7.91.0` e `zod@4.6.7`, ambos instalados. Comparação de pacotes npm 6.0.2 versus 7.0.2 não encontrou alterações nos arquivos do resolvedor Zod, que é o único importado pelos formulários CTRH. O contrato para outros resolvedores não é parte desta intervenção.

**Evidências locais antes do PR:** instalação limpa `npm ci` em Node 24, lint, auditoria, cobertura 379/379 e 84 arquivos, build/TypeScript, limites e proteção do bundle, exclusividade de ferramentas DEV e 56/56 Playwright (desktop e mobile), aprovados. `package-lock.json` e `package.json` conferidos por hashes Git contra os arquivos realmente testados. A análise de dependências não encontrou alertas altos ou críticos; os moderados já documentados permanecem no ambiente de desenvolvimento.

**Porta de publicação:** o pacote só pode ser integrado após CI remota e Preview Vercel `READY` no mesmo SHA do PR. Sem alteração de schema, dados, autorização, UX ou identidade artística. Rollback por revert do commit de dependências e lockfile em conjunto. A seção é um checkpoint de teste e não afirma, por si, que houve integração ou publicação.

## Estado operacional verificado após os PRs #223, #228 e #230 — 04/11/2026

**Production atualmente comprovada:** `main` no commit `7378c36f5755210fb6820c94305298ab3c9434e6`, deployment Vercel `dpl_EMweu2VWj6AS7aZ2hCKnvgeoPCjq`, estado `READY`, domínio oficial `https://demandas-rhsme-expansao.vercel.app/` com resposta HTTP 200. O login monumental aprovado foi integrado no PR #223 (merge `8d9d17d9e80faa43a7944d83010066842732f83a`). A correção de densidade, ações e assinatura institucional homologada foi integrada no PR #222 (merge `e76d9d1999d5adbbb085b3de5460b874a41dc5cc`). A confirmação HTTP e o deployment não substituem login real autenticado com credenciais.

**Modernização efetivamente publicada:** PR #228 (Vitest 5.1 e ferramentas de desenvolvimento) e PR #230 (Supabase JS 2.119.0, TanStack Query e complementos 5.106.0, Motion 14.9.1, tipos Node 26.6.6) integrados. O PR #230 registrou `npm ci`, audit high, assinaturas, compatibilidade, documentação, lint, 379 testes unitários/de integração, build, budget e segurança de bundle, 56 Playwright desktop/mobile. Os quatro workflows remotos (Dependency health, CodeQL, Storybook e fidelidade do login) passaram. Nenhuma migration, mutação de dados, RLS ou regra de produto mudou neste pacote.

**Pendências independentes submetidas a análise:** PR #226 tenta ESLint 10.14.0, ainda incompatível com o peer oficial do `eslint-plugin-jsx-a11y@6.10.2`; manter ESLint 9 sem `--force`. PR #221 foi encerrado sem merge por ser proposta anterior e incompatível com as alterações publicadas dos PRs #222 e #223; seu merge reintroduziria interface desatualizada. PR #147 foi encerrado sem merge: documenta um cenário histórico de snapshot Firebase com 3.201 demandas, não é contrato aprovado para a nova extração ainda não recebida. O PR #229 contempla documentação de diagnóstico, sem alteração funcional.

**Diagnóstico Knip recuperado:** em sandbox de 8 GiB com Node 24, `npm run analyze:unused` concluiu. Apontou `fast-check` como dependência de desenvolvimento sem uso estático; imports de `readdir-glob` e `@typescript-eslint/typescript-estree` em verificação de compatibilidade; e alguns exports/tipos não referenciados. São **achados de investigação**, não permissão para remover dependências ou exports. O erro de alocação anterior ocorreu exclusivamente em sandbox de 4 GiB (parser OXC requeria buffer maior); não caracteriza defeito do produto.

**Critério de conclusão:** propostas sem autorização de produto, material de migração sem arquivo-fonte e atualização major incompatível não podem ser considerados trabalho implementável ou publicado. Documentar o impedimento com evidência e preservar histórico dos PRs. Próxima carga de dados: receber arquivos originais, manifestos e metadados antes de qualquer dry-run e exigir aprovação do lote antes de gravar.

## Checkpoint histórico pré-publicação do PR #230 (04/11/2026)

**Estado anterior a esta proposta:** `main` no SHA `05b9a6c6eff9a34ff03a72c649c2007f91aeed95`, PR #228 integrado e respectiva Vercel Production em `READY`. O login monumental do PR #223 já foi publicado pelo merge `8d9d17d9e80faa43a7944d83010066842732f83a`; o registro de 1º de novembro logo abaixo é histórico e não autoriza reabrir a homologação artística.

**Pacote incremental em validação isolada:** atualização somente de `@supabase/supabase-js` (2.119.0), `@tanstack/react-query` e seus dois complementos oficiais (5.106.0), `motion` (14.9.1) e `@types/node` (26.6.6), com `package-lock.json` regenerado. Nenhuma alteração de regra de negócio, interface, RLS, migration, dados ou configuração de Production foi autorizada ou realizada neste pacote. O resultado dos gates deve acompanhar o PR correspondente antes de qualquer merge.

**PRs antigos ainda abertos:** #226 propõe ESLint 10.14.0, mas continua incompatível com o peer de `eslint-plugin-jsx-a11y@6.10.2`; não forçar. #229 está defasado após o PR #228 e exige sincronização documental. #221, anterior ao #222 e ao login monumental, e #147, baseado em documentação antiga do Trilho B, não podem ser integrados sem reconciliação e autorização específica.

**Reversibilidade:** atualização apenas de dependências pode ser revertida por revert do merge, conservando o lockfile correspondente; evidências de instalação, auditoria, lint, cobertura, build, bundle e Playwright devem ser anexadas ao PR. Este checkpoint não certifica publicação das novas versões nem substitui a consulta às verificações remotas.


<!-- IMPLEMENTATION_AUTHORIZATION: UX-LOGIN-001 -->

## Login monumental — UX-LOGIN-001, PR #223 (01/11/2026)

Autorização expressa para implementar exclusivamente o login monumental, preservando os contratos de autenticação. Branch limpa na abertura: `feat/login-arte-monumental-aprovada`, HEAD `2b4c4ddf8cd7d6bd2224558d31e03d80fe6cf733`; `origin/main` em `e76d9d1999d5adbbb085b3de5460b874a41dc5cc`. A diferença anterior contém somente os dois assets posteriores, preservados. `vercel.json` efetivo contém `deploymentEnabled: true`, diferente dos registros históricos de bloqueio abaixo; manter a configuração e não publicar em Production. O próximo passo autorizado é concluir implementação, validação e PR/Preview deste pacote, sem merge. Registro vinculante: UX-LOGIN-001. Original 1586 × 992 baixado e SHA-256 conferido; não substituir pela versão posterior de 1672 × 941 ou 3840 × 2161.

**Entrega:** implementação e evidências no commit de interface `eec443081549a4c31d91d996a551a69ce10e88f5`, PR [#223](https://github.com/WilsonMPeixoto-2/demandas-rhsme-expansao/pull/223). [Preview da branch](https://demandas-rhsme-expansao-git-f-206c67-wilson-m-peixotos-projects.vercel.app/), protegido pela configuração Vercel existente. Deployment de interface `dpl_EUZfodhQXsEJsTUTGh4QPB7nxQrw`, READY e HTTP 200: capturas reais 1586/1366/390, primeiro acesso e recuperação, com captura canônica idêntica à local e original/hash confirmados. Ver relatório [LOGIN_MONUMENTAL_CANONICO.md](design/LOGIN_MONUMENTAL_CANONICO.md), manifesto, overlay e diferenças. O PR registra o deployment final no SHA do HEAD documental.

**Verificação local:** 379 testes/84 arquivos, cobertura de linhas 82,33%; 26 testes de autenticação reexecutados após ajustar o placeholder; 56 cenários E2E exercitados (54 na execução geral e 2 smoke após atualizar seletor obsoleto); 4 provas visuais do login; lint, TypeScript/build, documentação 9/9, integridade, bundle, assinaturas aprovados. Audit high aprovado com 22 alertas moderados da árvore preservada. CI remota no PR, sem tratar verde como homologação artística. Nenhuma alteração de banco/migration, sessão ou dados. Os arquivos posteriores e as marcas existentes permanecem intactos.

**Correção de revisão:** o HEAD também escurece apenas a assinatura editorial e os placeholders para contraste AA. Teste independente contra pixels renderizados confirmou RED 3,7601:1 e GREEN ≥4,5:1 em desktop/mobile. Galeria local e métricas atualizadas; as capturas anteriores do Preview, no commit `eec4430`, são históricas. A suíte completa remota de `fa3e8d8` passou 56/56 com todos os gates; o PR registra CI e Preview da correção no SHA final.

**Pendência material restrita:** checkbox “Manter-me conectado” depende de decisão de persistência; não foi simulado. Ajuda oferece orientação local dos fluxos atuais. Domínio permanece `@rioeduca.net`. Reversão por revert dos commits deste pacote; referência/evidências preservadas. **Próxima atividade:** responsável examina o Preview e decide a homologação artística. Merge e Production não estão autorizados. Os registros antigos de próxima etapa abaixo são históricos e não ampliam esta missão.

## Continuidade pós-publicação TECH-DESIGN-005 — 30/10/2026

PR #215 integrado na main no commit `62304923dafa5b0448944c7a7845a703b27d474b`, Vercel Production READY. A inspeção autenticada posterior identificou limite indevido de 1.830 px no desktop, ações ocultadas em menu, compressão de carteiras e imagem Prefeitura Rio/Educação inválida no login. TECH-DESIGN-005 autorizou a correção localizada na branch `fix/desktop-density-actions-official-mark-20261030`. Preservar a sidebar Opção 2, permissões e dados. **Homologação concedida em 30/10/2026:** o responsável pelo produto examinou o Preview Vercel do PR #222 (SHA `367cb0597a8ac7bc9fe0d25000d51944b5e0b954`) e autorizou expressamente a promoção para Production. Os checks aplicáveis estavam verdes no SHA homologado. A autorização abrange exclusivamente o pacote TECH-DESIGN-005, sem mudanças funcionais ou artísticas adicionais. O PR ainda precisa ser integrado e o deployment de produção confirmado por SHA, READY e alias oficial antes de declarar a publicação concluída.

## Checkpoint de retomada do PR #215 — 30/10/2026

**PR #215 — Opção 2 homologada visualmente pelo responsável pelo produto em 30/10/2026.** O usuário examinou o Preview Vercel da branch `feat/sidebar-impeccable` no SHA `49e1aafa33c65935c181445d44a926b9e0832d6e` (`https://demandas-rhsme-expansao-q8t8gr65n-wilson-m-peixotos-projects.vercel.app`) e autorizou expressamente a promoção à produção. Os gates de documentação, auditoria, lint, cobertura, build, bundle, E2E, Storybook, integridade de design e CodeQL estão aprovados no mesmo SHA, com Vercel Preview `READY`. A correção de foco móvel e a composição estão incluídas nesse commit. **Próxima operação autorizada:** integrar o PR #215 sem alterações funcionais ou artísticas e confirmar a publicação na Vercel pelo SHA de merge. Este registro de pré-integração não equivale a afirmar que a publicação já ocorreu.

**Continuidade:** o [checkpoint técnico do PR #215](design/RETOMADA_PR215_CHECKPOINT_2026-10-30.md) documenta a execução e as falhas anteriores, preservadas como histórico. A homologação mais recente é a registrada acima. A verificação pós-merge deve confrontar o SHA da `main`, o deployment `READY` e o endereço público antes de declarar publicação concluída. As fotografias de 29/10 e 26/10 permanecem históricas.


## Fotografia operacional verificada em 29 de outubro de 2026 (antes do PR #219)

Este quadro reúne verificações realizadas **antes da integração do PR #219**, quando a `main` ainda apontava para o commit do PR #218. A integração do próprio PR #219 gerou novo commit e deployment: os SHAs e deployments abaixo registram proveniência, **não representam o estado ao vivo**. Na retomada, conferir diretamente GitHub, Vercel e Supabase. A fotografia de 26/10 logo abaixo permanece preservada como histórico.

| Verificação | Resultado |
|---|---|
| Branch `main` | `87ef08fc31d702119c281351d3b1918d18464414` — PR #218 integrado |
| Vercel Production | Deploy do SHA `87ef08fc` em estado **READY**; alterações #216–#218 foram documentais/de ferramentas, sem redesenho operacional |
| Supabase `CTRH PROCESSOS` | Projeto `kdhekkzwcokfrpcrsllr` consultado em 29/10: **ACTIVE_HEALTHY**. O registro `INACTIVE` abaixo refere-se exclusivamente à auditoria de 26/10 |
| GitHub Actions | PR #218: **Integridade do repertório de design, CodeQL e Dependency health aprovados** antes do merge; o PR #216 reparou o workflow YAML defeituoso |
| Plugin privado ChatGPT | **Visual Quality v0.1.1**, publicado como plugin pessoal, com diretrizes transversais de testes evolutivos, evidência fiel e aprovação visual humana |
| Governança visual | `AGENTS.md`, `.github/pull_request_template.md` e `docs/design/PROTOCOLO_PERMANENTE_EVOLUCAO_VISUAL_CTRH.md` atualizados e integrados pelo PR #218 |
| Storybook | Infraestrutura para histórias de componentes reais incorporada pelo PR #213; consultar `docs/design/STORYBOOK_CTRH_INTEGRACAO_REAL.md` |
| PR #215 (barra lateral) | **Aberto, não integrado**, branch `feat/sidebar-impeccable`, HEAD `c96fb16e7690620d257208eee2116e5c84873f3a`. O código da Opção 2 enviado pelo Gemini na conversa não foi confirmado nessa branch |
| Próximo passo visual | Auditar a implementação do PR #215, integrar apenas mudanças aprovadas e corrigir testes comprovadamente obsoletos, sem alterar a produção antes da homologação humana |

**Separação obrigatória:** um build em CI ou captura de DEV não substitui o preview autenticado nem a aprovação da composição; comparar imagens reais equivalentes, informar SHA e URL e preservar a funcionalidade do produto. Consulte o protocolo permanente de evolução visual.

## Estado material — fotografia histórica de 26 de outubro de 2026


| Item | Estado |
|---|---|
| Repositório | `WilsonMPeixoto-2/demandas-rhsme-expansao` |
| `main` anterior à Rodada 3.2 | `9be47339bafa6e44cc8a0fb4eaae9f43f90fb21d` |
| R4 | concluído e publicado |
| R5-1 | concluído, homologado e publicado |
| Auditoria transversal de layout | concluída, homologada e publicada |
| R5 Essencial | concluído, homologado e publicado pelos PRs #112 e #113 |
| Recuperação de senha | concluída, configurada no Supabase, homologada e publicada pelos PRs #112 e #113 |
| Rodada técnica 1 | concluída e publicada pelos PRs #116–#122 |
| Rodada técnica 2 | concluída e publicada pelos PRs #123–#128 |
| Correção responsiva da tabela | concluída e publicada pelos PRs #129–#131 |
| Rodada técnica 3 — TanStack Query | concluída e publicada pelos PRs #132–#134 |
| Consolidação documental da Rodada 3.1 | concluída pelo PR #135, merge `343871ffa32cf30f6cddded6b49d83ec05e2d64a` |
| PR documental anterior | #115 encerrado sem merge por substituição e obsolescência temporal |
| Consolidação técnica da Rodada 3.1 | concluída pelo PR #136: constante compartilhada e diagnóstico Knip |
| Preparação anterior ao TypeScript 6 — Rodada 3.2 | concluída pelo PR #137: atualizações de desenvolvimento, redução de exports e auditoria do `tsconfig` |
| PR funcional TanStack Query | #132, merge `e7ca96fa2f1474d27703967db641fd91a4e619c6` |
| PR de release TanStack Query | #133, merge `f9424b34ec9efd02d00f2e989d15816f52c5e480` |
| Encerramento da release | PR #134, merge `15aa5c049c3c7122db365eec6a2e9f629e3c38ea` |
| Production atual | `dpl_EqrEWJ4B9RVjSbbrSuuWNKe45YBN` — `READY` |
| SHA funcional publicado | `706570480288e60cf7070c3a4648fa6d37d9f8fb` |
| Supabase | `CTRH PROCESSOS`, ref `kdhekkzwcokfrpcrsllr`, região `sa-east-1`, **`INACTIVE` em 26/10/2026**; frontend Production continua configurado para esse projeto |
| Integridade conhecida | 379 demandas, zero excluídas, 764 históricos, 13 perfis |
| Deploy automático | `deploymentEnabled: false`, restaurado pelo PR #170 após confirmação da nova Production |
| Testes após TanStack Query | 365 testes unitários e de integração; 42 cenários Playwright aprovados |
| Implementação funcional autorizada | **UX-LOGIN-001 — somente login monumental, PR e Preview; sem merge/Production** (V1-E-A01 concluída) |
| Rodada 4 — TypeScript 6 | concluída pelo PR #138; compilador 6.0.3, lockfile reproduzível e gate integral aprovado |
| Atividade técnica atual | janela experimental de 03/09 concluída pelos PRs #176 e #178; TanStack Table 9.2.4 migrado integralmente; `main` em `4d9ec654b6feb1acd43329861eedd1ac5c8c12bf`; Production permanece deliberadamente na versão anterior, com deploy automático bloqueado |
| Próxima atualização candidata | debate B1 do Trilho B, com pré-flight técnico concluído; B2 permanece bloqueado até aprovação expressa das decisões B1 aplicáveis |

## Retomada técnica — 26 de outubro de 2026

- backend atual confirmado como **Supabase**; não há implementação Firebase/Firestore nem migração Supabase → Firebase;
- projeto Supabase `CTRH PROCESSOS` reportado como **INACTIVE**; migrations remotas não puderam ser listadas enquanto o banco permanece pausado;
- Production Vercel continua `READY` no SHA `706570480288e60cf7070c3a4648fa6d37d9f8fb`;
- a configuração de Production possui fallback público explícito para o projeto Supabase atual;
- se houver decisão de migração para Google, a alternativa recomendada para preservar o modelo relacional é **Firebase SQL Connect + Cloud SQL for PostgreSQL**, não uma conversão automática para Firestore;
- dependências foram atualizadas ao máximo viável sem contornar peers incompatíveis e o gate integral do PR #195 foi aprovado;
- TypeScript 7, ESLint 10 e `@hookform/resolvers` 6 permanecem bloqueados por incompatibilidades upstream comprovadas;
- o Axe 4.14 revelou dois padrões de nome acessível incompatíveis com WCAG 2.5.3; ambos foram corrigidos sem desativar regras, e o E2E final aprovou 42/42 cenários;
- relatório completo: `docs/maintenance/BANCO_E_DEPENDENCIAS_2026-10-26.md`;
- nenhuma reativação de banco, migration remota, mudança de provedor ou publicação em Production faz parte desta entrega.

## Rodadas técnicas concluídas

### Rodada 1

- `actions/checkout` e `actions/setup-node` atualizados para v7;
- Playwright 1.62.0;
- `@vitejs/plugin-react` 6.0.4;
- `globals` 17.8.0;
- `@supabase/supabase-js` 2.110.9;
- Error Boundaries globais e regionais;
- estabilização dos testes de fuso operacional e interação com menus;
- publicação concluída e bloqueio automático restaurado.

### Rodada 2

- Node 24 obtido do `package.json` pelos workflows;
- JSDOM 30.0.0 efetivamente usado pelo Vitest;
- Supabase Action 2.1.1 e CLI 2.111.0 fixadas;
- Knip 6.29.0 instalado em modo diagnóstico, sem autofix e fora do gate obrigatório;
- publicação concluída e bloqueio automático restaurado.

### Correção responsiva intermediária

- ampliação da área útil da carteira;
- tabela sem overflow em 1920 px e 1366 px;
- rolagem superior sincronizada em viewports estreitos;
- coluna Ações fixa quando necessária;
- preservação dos filtros, dados, permissões e regras de negócio.

### Rodada 3 — TanStack Query

- `@tanstack/react-query` 5.101.4;
- `QueryClient` único na raiz;
- cache separado por UUID de usuário;
- consultas simultâneas deduplicadas;
- mutations confirmadas pelo repositório;
- invalidação seletiva da carteira e da lixeira;
- agrupamento de eventos Realtime;
- limpeza de cache ao trocar usuário ou encerrar sessão;
- nova tentativa explícita após falha de conexão;
- sem optimistic updates;
- sem retries automáticos de mutation;
- Supabase preservado como fonte de verdade;
- nenhuma mudança em banco, migrations, RLS, dados ou regras de negócio.

A arquitetura vigente está descrita em `docs/architecture/ARQUITETURA_TANSTACK_QUERY_CTRH_v1.0.md`.

## Consolidação pós-TanStack Query — Rodada 3.1

A Rodada 3.1 foi concluída em dois PRs independentes e reversíveis.

### Consolidação documental — PR #135

- substituiu o plano desatualizado do PR #115;
- registrou que as Rodadas 1, 2 e 3 foram concluídas;
- instituiu a política de modernização proativa;
- atualizou o registro de oportunidades técnicas;
- documentou a arquitetura TanStack Query;
- sincronizou `AGENTS.md`, Handoff e Histórico Documental;
- adicionou `npm run check:docs` ao workflow principal de PRs, automatizando uma obrigação já vigente.

O PR #115 foi encerrado sem merge e preservado como histórico da preparação inicial.

### Consolidação técnica — PR #136

- criou `src/query/queryEvents.ts`;
- centralizou `demandas:retry` em `DEMANDAS_QUERY_RETRY_EVENT`;
- fez o Header emitir e `useDemandasData` escutar a mesma constante;
- preservou integralmente o valor e o comportamento de recuperação;
- executou `npm run analyze:unused` sem autofix;
- retirou o passo temporário do Knip antes do gate final;
- manteve o Knip fora do gate obrigatório.

### Resultado do Knip

Não foram encontrados:

- arquivos não utilizados;
- dependências não utilizadas;
- dependências ausentes ou não listadas;
- imports ou executáveis não resolvidos;
- problemas de configuração.

Foram identificados 18 símbolos exportados sem consumidor externo detectado:

- 10 são usados internamente e possuem apenas visibilidade pública maior do que a necessária;
- 7 não participam do runtime atual, mas exigem revisão específica antes de remoção por alcançarem prazos legados, tipos de domínio ou contratos Supabase;
- `Json`, de `database.types.ts`, deve ser preservado como contrato tipado do banco.

Nenhum arquivo, dependência, export ou contrato foi removido na Rodada 3.1. As limpezas possíveis permanecem recomendações separadas e não autorizadas automaticamente.

A análise integral está em `docs/execution/RODADA_3_1_DIAGNOSTICO_KNIP_2026-08-03.md`.

### Limites preservados

A Rodada 3.1 não alterou:

- pacote ou versão;
- comportamento funcional;
- interface;
- banco, migrations, RLS ou dados;
- cache, Realtime, mutations ou sessão;
- regras de negócio;
- deployment de Production.

## Preparação anterior ao TypeScript 6 — Rodada 3.2

A Rodada 3.2 foi executada pelo PR #137 como preparação de baixo risco, sem atualizar o compilador.

### Atualizações integradas

- `@playwright/test` 1.62.1;
- `@types/react` 19.2.18;
- `@types/react-dom` 19.2.4;
- `@vitejs/plugin-react` 6.0.5;
- `csv-parse` 7.0.2;
- `globals` 17.9.0;
- JSDOM 30.0.1;
- Knip 6.31.0.

O lockfile foi regenerado pelo npm no GitHub Actions e gravado na branch pelo commit `2a1e3260640c39a2668564cfd163c2913f4b733e`, sem edição manual.

### Limpeza conservadora

Dez símbolos usados internamente deixaram de ser exportados. Nenhum símbolo, arquivo ou comportamento foi removido.

O diagnóstico final do Knip passou de 18 para oito símbolos preservados:

- `isLegacyDeadlineCompletion`;
- `canPreserveMissingDeadline`;
- `canUseDeadlineStateAfterRegistration`;
- `getPrazoFinalSemantics`;
- `PrazoSemantics`;
- `DatabaseR4`;
- `DeadlineValue`;
- `Json`, como contrato intencional do banco.

Não foram encontrados arquivos ou dependências não utilizadas, dependências ausentes, imports não resolvidos ou problemas de configuração.

### Auditoria do compilador

O `tsconfig.json` atual foi auditado contra a preparação do TypeScript 6. A configuração já usa opções modernas, estritas e compatíveis; nenhuma alteração preventiva ou relaxamento de regra foi necessário.

Permanecem adiadas para PRs isolados, somente com benefício aplicável, as atualizações de Supabase JS, React Hook Form e resolvers, Motion e Vite core. Atualizações major de ESLint, Testing Library, tipos do Node e TypeScript 7 também ficaram fora do escopo.

A Rodada 3.2 não altera banco, migrations, RLS, dados, regras de negócio, cache, Realtime, autenticação ou comportamento funcional.

## Rodada 4 — TypeScript 6

A Rodada 4 foi concluída pelo PR #138.

### Alteração integrada

- TypeScript 5.9.3 atualizado para TypeScript 6.0.3;
- versão exata registrada em `package.json`;
- lockfile regenerado pelo npm em Node 24;
- typescript-eslint 8.65.0 confirmado com a mesma instalação deduplicada do compilador;
- nenhuma outra dependência direta atualizada;
- código-fonte e `tsconfig.json` preservados sem alterações.

### Validação

- zero vulnerabilidades;
- 578 assinaturas e 159 attestations verificadas;
- documentação 9/9;
- lint aprovado;
- 80 arquivos e 365 testes aprovados;
- cobertura global de linhas de 82,54%;
- build TypeScript/Vite aprovado;
- bundle inicial de 219.506 bytes, 54,95% abaixo da linha de base;
- inspeção do bundle público aprovada;
- três testes de compatibilidade transitiva aprovados;
- 42 cenários Playwright aprovados em desktop e mobile;
- Knip sem novos achados.

### Limites preservados

A Rodada 4 não altera comportamento, layout, regras de negócio, Supabase, banco, migrations, RLS, dados, cache, Realtime, autenticação, mutations ou Production. Os workflows temporários de geração e diagnóstico foram removidos antes do gate final.

A evidência completa está em `docs/execution/RODADA_4_TYPESCRIPT_6_RELATORIO_FINAL_2026-08-03.md`.

## Rodada 5 — Atualizações compatíveis de pacotes

A Rodada 5 foi executada pelo PR #143.

### Atualizações integradas

- `@supabase/supabase-js` 2.112.0;
- `react-hook-form` 7.84.0;
- `@hookform/resolvers` 5.7.1;
- `motion` 12.43.0;
- Vite 8.2.0;
- `@testing-library/jest-dom` 7.0.0.

O lockfile foi regenerado pelo npm em Node 24. Node `24.x`, `@types/node` 24.13.3 e TypeScript 6.0.3 foram preservados. Nenhum código-fonte, `tsconfig`, banco, migration, RLS, dado, regra de negócio, Supabase remoto ou Production foi alterado.

### ESLint 10

A instalação limpa do ESLint 10 foi bloqueada pelo peer dependency oficial de `eslint-plugin-jsx-a11y` 6.10.2, que admite somente ESLint até a linha 9. Não foram usados `--force`, `--legacy-peer-deps`, código não publicado nem retirada da fiscalização de acessibilidade. ESLint e `@eslint/js` permanecem em 9.39.5 até uma versão estável compatível do plugin.

### Validação

- zero vulnerabilidades;
- 576 assinaturas e 159 attestations verificadas;
- documentação 9/9;
- lint aprovado;
- 80 arquivos e 365 testes aprovados;
- cobertura global de linhas de 82,54%;
- TypeScript 6.0.3 e Vite 8.2.0 aprovados;
- bundle inicial de 220.300 bytes, 54,79% abaixo da linha de base;
- inspeção pública aprovada;
- Knip sem novos achados;
- 42 cenários Playwright aprovados em desktop e mobile.

A evidência completa está em `docs/execution/RODADA_5_ATUALIZACOES_PACOTES_RELATORIO_FINAL_2026-08-03.md`.

## Correção emergencial de segurança — 9 de agosto de 2026

Durante o gate do pacote G1, o `npm audit --audit-level=high` passou a reprovar a árvore já existente por `GHSA-rgw5-rvv9-x895`, bypass de DoS em `brace-expansion` que alcançou a versão `5.0.8` anteriormente fixada por override global. O alerta não foi introduzido pelo G1.

A investigação no PR #149 comprovou que um único override global é inadequado porque consumidores antigos e modernos de `minimatch` dependem de linhas de API diferentes. Foram testadas e rejeitadas sem integração as alternativas `2.1.3` e override global `2.1.4`. O upstream oficial publicou backports do advisory em múltiplas linhas de manutenção.

A correção adotada remove o override global de `brace-expansion`, deixa o npm resolver a linha segura compatível com cada consumidor, remove os dois patches locais de `minimatch` e retira `patch-package` e seu `postinstall`, que deixam de ter finalidade. O teste transitivo passa a validar consumidores antigos e modernos e reproduz os casos de regressão do advisory.

A validação dedicada comprovou instalação limpa, zero vulnerabilidades de auditoria, assinaturas válidas, compatibilidade transitiva, lint, testes, build e inspeção de bundle. O gate integral inclui ainda cobertura e Playwright antes da integração. O pacote não altera regra de negócio, banco, migrations, RLS, dados, cache, autenticação, Vercel ou interface.

A investigação e as evidências estão em `docs/maintenance/BRACE_EXPANSION_SECURITY_2026-08-09.md`.

## Manutenção geral e G1 — 29–30 de agosto de 2026

A rodada autorizada de modernização foi concluída sem alterar dados, migrations, RLS ou Supabase Production.

### Dependências e segurança

- PR #158 integrou o grupo seguro de dependências de desenvolvimento;
- PR #161 atualizou Supabase JS para 2.112.4, React Hook Form para 7.86.0, resolvers para 5.9.1, React Router para 8.3.1, Sonner para 2.0.8 e demais patches compatíveis;
- `fast-check@4.9.0` foi adicionado como ferramenta de desenvolvimento para os futuros testes gerativos do Trilho B;
- o lockfile foi regenerado pelo npm e a vulnerabilidade transitiva então detectada em `nanoid <3.3.18` foi eliminada sem `--force`;
- audit, assinaturas, lint, testes, cobertura, build, bundle e Playwright permaneceram verdes.

### G1 TanStack Query

O PR #163 concluiu o G1:

- `@tanstack/eslint-plugin-query@5.101.4` com configuração oficial `flat/recommended`;
- `@tanstack/react-query-devtools@5.101.4` somente em desenvolvimento;
- correção da dependência instável de `refetch` identificada pelo novo lint;
- gate `check:dev-only-tools` impedindo Devtools no bundle de produção;
- inspeção pública do bundle mantida no CI.

### Supabase CLI

O PR #166 atualizou `supabase/setup-cli` para v3.0.0 e fixou o Supabase CLI em 2.116.0. O gate local aprovou a inicialização do Supabase efêmero, todos os invariantes existentes e o replay integral das migrations a partir do zero. Nenhuma migration nova foi criada ou aplicada ao Production.

### Motion

O PR #167 atualizou `motion` de 12.43.0 para 13.1.1. A major 13 foi reaplicada sobre a `main` já atualizada e aprovada novamente por audit, assinaturas, lint, cobertura, build, bundle e Playwright.

### Itens deliberadamente não integrados

- TanStack Table 9: o PR #155 comprovou quebra funcional e foi encerrado; exige migração própria;
- TypeScript 7 e ESLint 10: continuam dependentes de avaliação específica de compatibilidade;
- React Compiler/Oxc e Devtools unificados: permanecem experimentais para o nível de risco atual;
- observabilidade externa: depende de desenho prévio de privacidade, retenção e sanitização.

Evidências principais: `docs/maintenance/DEPENDENCY_UPDATES_2026-08-29.md`, `docs/maintenance/G1_QUERY_TOOLING_2026-08-29.md` e `docs/maintenance/SUPABASE_CLI_2_116_0_2026-08-30.md`.

### Publicação e encerramento operacional — 30 de agosto de 2026

- PR #168 sincronizou o Handoff e o Plano Consolidado com a manutenção integrada;
- PR #169 habilitou temporariamente os Git Deployments, passou pelo Preview `dpl_A1FL86oeTNEcyBTzDk1fXUBgGJxV` em estado `READY`, pelo gate `Dependency health` integral e publicou a mesma base em Production;
- a Production vigente é `dpl_EqrEWJ4B9RVjSbbrSuuWNKe45YBN`, estado `READY`, no SHA funcional `706570480288e60cf7070c3a4648fa6d37d9f8fb`;
- PR #170 restaurou `git.deploymentEnabled: false` após a confirmação da Production;
- nenhuma migration, RLS, dado ou regra de negócio foi alterada durante a publicação;
- o Supabase `CTRH PROCESSOS` permaneceu `ACTIVE_HEALTHY`, com health/readiness em HTTP 200 após a promoção.


## Janela experimental pré-migração — 3 de setembro de 2026

O atraso no recebimento dos dados e a inexistência de usuários finais liberados foram usados deliberadamente como janela de experimentação técnica, com autorização para testar versões recém-publicadas e majors de maior risco antes da migração.

O PR #176 integrou à `main`, após gate integral verde:

- `@supabase/supabase-js` 2.114.0;
- TanStack Query, plugin de ESLint e Devtools 5.102.8;
- Motion 13.2.0;
- React Hook Form 7.87.0;
- Zod 4.5.4;
- Testing Library React 16.3.3 e user-event 14.6.7;
- `@types/node` 26.4.1;
- `globals` 17.12.0;
- Knip 6.34.0;
- `typescript-eslint` 8.69.0;
- correção transitiva de `browserslist` no lockfile.

Três limites foram comprovados por execução, não por cautela abstrata:

1. **TanStack Table 9.2.4:** instalou, mas produziu 14 falhas concentradas na API da tabela (`getCoreRowModel is not a function`). Permanece em 8.21.3 e passa a exigir migração estrutural própria.
2. **TypeScript 7.0.2:** instalação bloqueada por peer oficial de `typescript-eslint@8.69.0`, que exige TypeScript abaixo de 6.1.
3. **ESLint 10.9.1:** instalação limpa bloqueada por `eslint-plugin-jsx-a11y@6.10.2`, cujo peer oficial termina na linha ESLint 9.

Nenhum experimento usou `--force`, `--legacy-peer-deps`, retirada de regra de acessibilidade ou supressão artificial de incompatibilidade.

A Production **não foi atualizada nesta rodada**. Continua em `dpl_EqrEWJ4B9RVjSbbrSuuWNKe45YBN`, SHA funcional `706570480288e60cf7070c3a4648fa6d37d9f8fb`, enquanto `git.deploymentEnabled: false` permanece ativo. Nenhuma migration, RLS, dado ou regra de negócio foi alterada.

## Migração estrutural TanStack Table 9 — 3 de setembro de 2026

O PR #178 concluiu a migração da tabela principal para `@tanstack/react-table@9.2.4`, sem recorrer ao adaptador legado `useLegacyTable`.

A migração substituiu a API v8 por:

- `useTable` no lugar de `useReactTable`;
- `tableFeatures` com features explícitas;
- `rowSortingFeature` e `createSortedRowModel()`;
- `rowPaginationFeature` e `createPaginatedRowModel()`;
- `columnSizingFeature` para preservar larguras e `getTotalSize()`;
- `sortFn` no lugar de `sortingFn`;
- `row.getAllCells()` porque o produto não utiliza column visibility;
- helper de colunas tipado pela feature set da v9.

A primeira tentativa simples de upgrade havia falhado porque a v8 incluía implicitamente recursos que na v9 são opt-in. A migração corrigiu esses contratos de forma explícita, preservando o comportamento visível da tabela.

Gate final:

- 80 arquivos de teste aprovados;
- 365 testes unitários e de integração aprovados;
- build TypeScript/Vite aprovado;
- bundle inicial de 220.031 bytes, igual à medição imediatamente anterior à migração;
- inspeção do bundle público aprovada;
- 42/42 cenários Playwright aprovados em desktop e mobile, incluindo os três cenários específicos de responsividade da tabela;
- nenhuma alteração de banco, migrations, RLS, dados ou regra de negócio.

A Production não foi atualizada. O deploy automático permanece bloqueado.

## Pré-flight B1 do Trilho B — 3 de setembro de 2026

A auditoria do caminho histórico de migração confirmou que ele **não deve ser reutilizado sem revisão** para a futura carga real. O normalizador atual pode inferir tipo, aplicar classificação padrão `Outros` e setor padrão; a RPC `importar_sme_demandas_lote`, no modo apply, insere diretamente em `sme_demandas`. Esses comportamentos não atendem ao contrato recomendado de recepção preservativa do B1.

O diagnóstico completo está em `docs/execution/B1_PREIMPLEMENTACAO_CTRH_2026-09-03.md`. Nenhuma decisão B1 foi inferida ou registrada como aprovada. B2 continua bloqueado até decisão expressa. Nenhuma carga, migration, RLS, dado ou serviço remoto foi alterado.


## Regra permanente de modernização proativa

Atualizações e instalações não ficam restritas a rodadas periódicas.

Em qualquer correção, melhoria visual, nova funcionalidade ou investigação de erro, o executor deve avaliar se a tecnologia atual limita a solução. Quando uma atualização, pacote ou ampliação tecnológica puder produzir resultado materialmente melhor, mais confiável ou definitivo, a proposta deve ser apresentada antes da implementação.

A proposta deve informar problema, limite atual, benefício, alternativa sem dependência, compatibilidade, segurança, privacidade, bundle, testes, manutenção e rollback.

Essa regra não autoriza instalação silenciosa nem obriga a adoção. O responsável pelo produto decide. Também não permite manter solução inferior apenas para evitar avaliar tecnologia moderna quando o ganho for concreto e proporcional.

Consulte:

- `docs/product/POLITICA_MANUTENCAO_DEPENDENCIAS_CTRH_v1.1.md`;
- `docs/execution/PLANO_CONSOLIDADO_MANUTENCAO_MODERNIZACAO_CTRH_v1.1.md`;
- `docs/product/REGISTRO_OPORTUNIDADES_TECNICAS_MODERNIZACAO_CTRH_v1.1.md`.

## R5 Essencial — direção e escopo vigente

GOV-013 adota completude operacional em lugar de exaustão documental. Código, Supabase, interface e testes atuais foram confrontados antes da autorização.

O pacote publicado limita-se a:

- expor `Registrar andamento` para administrador/editor em demanda não encerrada;
- preservar o status no andamento e atualizar próxima providência e data;
- reutilizar a transição existente para reabrir demanda encerrada;
- retirar o status atual das opções de destino e usar rótulos contextuais;
- reconhecer o drawer e as rotas profundas como prontuário operacional inicial;
- endurecer as duas RPCs anteriores ao R4 como wrappers das regras atuais, sem nova estrutura ou alteração de dados.

Página completa, snapshots, backfill, categorias de evento, paginação remota, refinamentos avançados de retorno e demais extensões não estão autorizados. O modal histórico permanece como atalho compatível, sem evolução concorrente ao drawer.

## Recuperação de senha essencial

AUTH-E-D01 autoriza o fluxo mínimo `Esqueci minha senha` → confirmação neutra → link do Supabase → `/redefinir-senha` → nova senha. Somente o evento `PASSWORD_RECOVERY` habilita a alteração; links ausentes, inválidos ou expirados permanecem sem acesso ao formulário. O pacote não cria estrutura de banco nem consulta a existência da conta.

Em 1º de agosto de 2026, o redirect exato `https://demandas-rhsme-expansao.vercel.app/redefinir-senha` foi adicionado e confirmado no Supabase Auth. A política remota de senha foi alinhada à aplicação: mínimo de oito caracteres, com minúscula, maiúscula e número. A verificação de senhas vazadas permanece indisponível no plano Free e não houve contratação ou mudança de plano.

A evidência consolidada está em `docs/execution/RELATORIO_VALIDACAO_COMPLETUDE_OPERACIONAL_2026-08-01.md`: zero vulnerabilidades, 76 arquivos/354 testes Vitest, cobertura acima dos limites, 36/36 cenários Playwright, build e bundle aprovados, rota direta de recuperação protegida na Vercel, migration remota presente, ACLs dos wrappers confirmadas e Preview/Production verificados.

## R5-1 — regra vigente

### Exclusão

- somente administrador ativo pode excluir demandas;
- editor e leitor não recebem a ação `Excluir`;
- exclusão é lógica e nunca física;
- motivo com pelo menos dez caracteres é obrigatório;
- banco registra ator, data, hora e evento histórico;
- dados e histórico permanecem preservados.

### Consulta administrativa

A área `/admin` contém a seção `Demandas excluídas`, somente para administradores, com:

- contagem dos registros excluídos;
- pesquisa por número, assunto, responsável, setor, status, motivo e autor comprovável;
- listagem dos dados principais;
- detalhe somente leitura;
- motivo, data e autoria da exclusão;
- dados preservados da demanda;
- histórico completo.

Quando a autoria não puder ser comprovada, a interface usa `Autor não identificado` e não inventa nome.

### Restauração

Não existe restauração no produto:

- não há botão ou fluxo visual;
- não há método público nos tipos, hooks ou repositórios;
- não há edição ou mudança de status na lixeira;
- a função técnica do banco permanece definida, mas não possui `EXECUTE` para `public`, `anon`, `authenticated` ou `service_role`;
- recuperação excepcional somente poderá ocorrer fora da aplicação, por procedimento controlado do proprietário do banco.

O tipo histórico `restauracao` permanece reconhecido apenas para leitura de eventual evento anterior.

## Auditoria transversal de layout

### Problemas corrigidos

- remoção do ID numérico do modal de edição;
- retirada de textos permanentes sobre legado e migração;
- remoção da expressão `Responsável legado`;
- campo `Motivo da alteração *` exibido somente quando a ação exige justificativa;
- textarea do motivo em largura integral, com altura adequada e sem redimensionamento;
- remoção de UUIDs e nomes de campos internos do histórico;
- tradução dos estados e eventos técnicos para linguagem de produto;
- remoção de referências a migration, lote, hash e sistema anterior;
- substituição de `Vínculo legado pendente` por `Responsável não vinculado`;
- substituição de `Processo #ID` por `Processo não localizado`;
- barreira comum contra mensagens brutas de Supabase, PostgREST e PostgreSQL;
- simplificação da linguagem da área administrativa e dos avisos de integridade.

### Verificação final dos formulários

Todos os campos funcionais permaneceram disponíveis.

**Edição:**

- Assunto;
- Responsável;
- Prazo interno;
- Prazo final;
- Setor;
- Motivo da alteração, somente quando aplicável.

**Nova demanda:**

- Tipo;
- Número;
- Assunto;
- Responsável;
- Prazo interno;
- Prazo final;
- Status;
- Setor;
- Classificação;
- Próxima providência;
- Data da próxima providência;
- justificativa de data passada, quando aplicável.

O campo `Próxima providência` recebeu largura integral, altura mínima, rótulo flutuante, foco e tipografia compatíveis com o padrão profissional do produto.

### Avisos e orientações

Foram confirmadas mensagens explicativas no momento pertinente:

- ao salvar alteração sem motivo obrigatório: `Informe o motivo da alteração para continuar (mínimo de 10 caracteres).`;
- orientação do motivo: `O motivo será registrado no histórico da demanda.`;
- ao salvar nova demanda sem prazo interno: diálogo `Prazo interno obrigatório`;
- orientação do diálogo: `Toda nova demanda deve possuir um prazo interno definido. Informe a data antes de salvar o cadastro.`;
- em status ativo sem providência: `Descreva a próxima providência com pelo menos 5 caracteres.`;
- sem data de acompanhamento: `Informe a data de acompanhamento.`

Mensagens específicas, como data parcialmente preenchida, permanecem preservadas. Nenhum aviso de regra usa UUID, código de banco, nome de coluna ou linguagem de infraestrutura.

### Limites

O pacote não altera:

- regras de prazo e justificativa;
- tratamento dos registros importados;
- modelo ou dados do Supabase;
- permissões por papel;
- indicadores do Radar;
- filtros e comportamento por carteira;
- exportação analítica;
- qualquer decisão ou código do R5-2.

## Auditoria transversal já publicada — validação

### Gate combinado final

Deployment: `dpl_8vU2o1ojgQDsjck7twsaaYUbJwGd` — `READY`.

- auditoria de dependências: zero vulnerabilidades;
- assinaturas verificadas: 560 pacotes;
- atestações verificadas: 147 pacotes;
- compatibilidade transitiva: 3/3;
- documentação: 9/9;
- lint: aprovado;
- 71 arquivos e 328 testes aprovados;
- cobertura global de linhas: 81,74%;
- TypeScript e build Vite: aprovados;
- bundle inicial: 194.126 bytes, 60,16% abaixo da linha de base;
- inspeção pública: aprovada.

### Navegador

Foram aprovados quatro cenários focais:

- edição em desktop;
- nova demanda em desktop;
- edição em mobile de 320 px;
- nova demanda em mobile de 320 px.

As provas confirmaram preservação dos campos, mensagens ao salvar, qualidade visual dos controles e ausência de overflow horizontal.

Os 22 cenários regressivos existentes também permaneceram aprovados em desktop e mobile, incluindo acessibilidade, navegação, filtros, modais, exportação e console.

## Auditoria transversal já publicada — Production

- deployment `dpl_7G72xFXcQUKtYELrGhXha1xi7UPE` em estado `READY`;
- target `production`;
- domínio principal: HTTP 200;
- `/demandas`: HTTP 200;
- `/admin`: HTTP 200;
- rewrites SPA preservados;
- assets da versão publicada carregados corretamente.

## Supabase remoto

As Rodadas técnicas 1, 2, 3 e 4, a correção responsiva e as Rodadas 3.1 e 3.2 não alteraram o banco remoto, dados, migrations, RLS ou regras.

Para a conclusão funcional inicial, a migration `20260801044712_r5_essential_harden_pre_r4_progress_status` permanece registrada remotamente. Ela não altera dados: apenas converte os dois contratos anteriores ao R4 em wrappers e deixa `EXECUTE` somente para `authenticated`. A verificação posterior confirmou 379 demandas ativas, zero excluídas, 764 históricos, `search_path` vazio e ausência de execução por `anon` ou `service_role` nesses wrappers.

## Endurecimento técnico integrado — 26 de outubro de 2026

Foi integrada pelo PR #196 uma rodada independente de endurecimento sem alteração funcional:

- CodeQL para JavaScript/TypeScript e GitHub Actions;
- headers HTTP básicos no `vercel.json`: `nosniff`, bloqueio de framing, `no-referrer` e restrição de APIs de navegador não utilizadas;
- nenhuma CSP nesta etapa, por depender da decisão de backend e de futuras integrações externas;
- nenhuma dependência npm, migration, RLS, dado ou regra de negócio alterada;
- proteção/ruleset da `main` permanece configuração externa a ser comprovada diretamente no GitHub;
- `Dependency health` e CodeQL concluíram com sucesso no SHA validado do PR;
- a autorização expressa da rodada foi reconciliada formalmente no Registro de Decisões em `TECH-HARDEN-001`; a proteção da `main` foi autorizada em `TECH-HARDEN-002`;
- ruleset importável `docs/maintenance/rulesets/cthr-main-protection.json` preparado para a branch padrão; a ativação administrativa ainda precisa ser confirmada no GitHub;
- secret scanning básico não exige instalação adicional no repositório público.

Evidência: `docs/maintenance/ENDURECIMENTO_TECNICO_2026-10-26.md`.

## Próxima etapa

Com a rodada de manutenção concluída, a próxima frente técnica de avaliação é a fundação B1 do Trilho B de migração, sujeita às decisões e autorizações específicas previstas na governança. O trabalho deve permanecer sem carga dos 3.201 registros reais em Production e com preservação integral dos dados legados, inclusive estados hoje incompatíveis com regras de criação do sistema novo.

**Frente visual independente:** a próxima análise de interface é a retomada do PR #215, preservando o processo de Preview, testes evolutivos e homologação artística antes de qualquer merge. Esta manutenção documental não inicia essa análise nem autoriza alteração visual.

O `fast-check` já disponível deve ser empregado nos testes gerativos das transformações quando o B1/B2 chegar a essa camada. pgTAP deve ser avaliado para invariantes locais de banco antes de qualquer adoção definitiva. `json-canonicalize` permanece reservado ao B2, quando os hashes canônicos de proveniência forem implementados.

A migração estrutural para TanStack Table 9 **já foi concluída** pelo PR #178; eventuais atualizações futuras são distintas dessa migração. Observabilidade, Lighthouse CI, MSW, ESLint 10 e TypeScript 7 permanecem frentes independentes, sem autorização automática. CodeQL passou a integrar a rodada de endurecimento técnico de 26/10.

Nenhuma extensão funcional do R5 avançado, R1 residual, R2 ou ciclos posteriores é autorizada por inferência. E2, segurança final e homologação consolidada do R12 permanecem gates antes da entrega final do produto.

## Ateliê profissional de design e infraestrutura visual — 29 de outubro de 2026

Aprovada pelo responsável do produto a implantação do repertório de ferramentas de design **para todo o CTRH**, com primeira alteração artística limitada à **barra lateral** e sujeita a aprovação visual independente.

O PR #208 introduz `impeccable-frontend-design` como skill coordenadora, mantendo Frontend Design, UI/UX Pro Max, Impeccable e Vercel Web Interface Guidelines como fontes especializadas; Apple HIG é referência estética. `AGENTS.md` passa a acionar esse método em tarefas visuais. Os recursos são **infraestrutura de trabalho de agente**, não bibliotecas importadas pelo runtime do aplicativo.

O Playwright fornece capturas do componente real e um inventário visual do produto em ambiente de teste. Os quatro SVGs Phosphor e o atlas HTML são candidatos de estudo; não substituem a marca, os ícones, as rotas ou a arte aprovada na operação. A publicação do PR não representa homologação de uma sidebar redesenhada.

As verificações de design e o fluxo de screenshots estão em `.github/workflows/design-tooling-check.yml` e `.github/workflows/sidebar-visual.yml`, respectivamente. O registro vinculante é `TECH-DESIGN-001`; a política vigente de homologação e publicação permanece aplicável.

## Referências documentais — governança, operação e registros históricos

Esta relação reúne fontes de natureza diferente: documentos vinculantes, referências técnicas e relatórios datados de execução. A autoridade e a ordem de leitura são as de `AGENTS.md` e do Registro de Decisões; a presença de um relatório nesta lista não o torna norma vigente. Para alterações visuais, aplica-se também `docs/design/PROTOCOLO_PERMANENTE_EVOLUCAO_VISUAL_CTRH.md`.

1. `docs/execution/ADENDO_GOVERNANCA_POR_ETAPA_CTRH_v2.0.4.md`;
2. `docs/product/PROTOCOLO_HOMOLOGACAO_DECISOES_PRODUTO_CTRH_v1.3.md`;
3. `docs/product/REGISTRO_DECISOES_PRODUTO_CTRH.md`;
4. `docs/product/PRINCIPIO_PRESERVACAO_INFORMACIONAL_CTRH_v1.0.md`;
5. `docs/product/POLITICA_SINCRONIZACAO_DOCUMENTAL_CTRH_v1.1.md`;
6. `docs/product/POLITICA_MANUTENCAO_DEPENDENCIAS_CTRH_v1.1.md`;
7. `docs/PRODUCT_CONTEXT.md`;
8. `docs/execution/Plano_Integrado_Reformulado_CTRH_v3.1.md`;
9. `docs/execution/Plano_Executivo_Operacao_Atual_CTRH_v1.2.md`;
10. `docs/execution/PLANO_CONSOLIDADO_MANUTENCAO_MODERNIZACAO_CTRH_v1.1.md`;
11. `docs/product/REGISTRO_OPORTUNIDADES_TECNICAS_MODERNIZACAO_CTRH_v1.1.md`;
12. `docs/architecture/ARQUITETURA_TANSTACK_QUERY_CTRH_v1.0.md`;
13. `docs/execution/RODADA_3_1_CONSOLIDACAO_DOCUMENTAL_2026-08-03.md`;
14. `docs/execution/RODADA_3_1_DIAGNOSTICO_KNIP_2026-08-03.md`;
15. `docs/execution/RODADA_3_2_PREPARACAO_TYPESCRIPT_2026-08-03.md`;
16. `docs/execution/RODADA_3_2_RESULTADO_FINAL_KNIP_2026-08-03.md`;
17. `docs/execution/ATUALIZACAO_COMPLETUDE_OPERACIONAL_2026-08-01.md`;
18. `docs/execution/RELATORIO_VALIDACAO_COMPLETUDE_OPERACIONAL_2026-08-01.md`;
19. `docs/execution/ATUALIZACAO_POS_R4_PRE_R5_2026-07-30.md`, como histórico de sequência;
20. `docs/product/PAUTA_DECISOES_R5_2026-07-30.md`, como pauta reconciliada;
21. `docs/adr/ADR-003-historico-e-exclusao-logica.md`;
22. `docs/execution/RELATORIO_VALIDACAO_R5_1_2026-07-30.md`;
23. `docs/execution/ENCERRAMENTO_R5_1_2026-07-30.md`;
24. `docs/execution/AUDITORIA_LAYOUT_INFORMACOES_INTERNAS_2026-07-30.md`;
25. `docs/execution/HISTORICO_DOCUMENTAL_CTRH.md`;
26. `docs/maintenance/BRACE_EXPANSION_SECURITY_2026-08-09.md`;
27. `docs/maintenance/DEPENDENCY_UPDATES_2026-08-29.md`;
28. `docs/maintenance/G1_QUERY_TOOLING_2026-08-29.md`;
29. `docs/maintenance/SUPABASE_CLI_2_116_0_2026-08-30.md`;
30. `docs/design/PROTOCOLO_PERMANENTE_EVOLUCAO_VISUAL_CTRH.md`;
31. este Handoff.

## Regra de continuidade

O projeto segue a sequência discutir, decidir, registrar, implementar e homologar.

Além disso, toda tarefa deve incluir avaliação de limites tecnológicos: quando uma atualização ou instalação puder produzir solução substantivamente superior, ela deve ser apresentada como proposta, sem instalação silenciosa e sem transformar recomendação em autorização.

Depois da manutenção de 29–30 de agosto, nenhuma nova modernização se abre automaticamente. A retomada dos trabalhos deve respeitar as autorizações em vigor: Trilho B de migração e a evolução visual específica expressamente aprovada podem ser planejados de forma independente, sem inferir autorização para novos ciclos. A próxima análise de interface é o PR #215; não implica autorização de merge.

## Governança visual permanente e ferramentas ChatGPT — 29 de outubro de 2026

- **PR #216:** corrigiu o YAML de `.github/workflows/design-tooling-check.yml`, com validação verde e integração à `main`.
- **PR #217:** preparou o plugin privado Visual Quality e a habilidade técnica de revisão de PRs. O plugin ChatGPT foi posteriormente atualizado à **versão 0.1.1**, de maneira independente da atualização do repositório.
- **PR #218:** publicou, com CI aprovado, o protocolo `docs/design/PROTOCOLO_PERMANENTE_EVOLUCAO_VISUAL_CTRH.md`, as regras no `AGENTS.md`, as skills coordenadoras e o checklist do template de PR.
- **Uso obrigatório:** sempre avaliar se a reprovação de teste é regressão, expectativa obsoleta, ambiente incompatível ou instabilidade; alterar testes somente para refletir decisões aprovadas, nunca ocultar defeitos; preferir notebooks/monitores de trabalho com mobile essencial; entregar preview real e capturas antes/depois identificadas para homologação humana.
- O **PR #215 continua isolado**, sem merge nem publicação artística. Na retomada, comparar o material do Gemini com o código efetivo antes de qualquer alteração.

## Ateliê Storybook de componentes reais — 29 de outubro de 2026

Em complemento à infraestrutura de design do PR #208, o PR #213 integra Storybook 10.6.x somente como dependência de desenvolvimento, mantendo os scripts Playwright já publicados. Suas histórias importam `SiteNavigation` e `BrandLogo` reais, sem reconstrução do produto e sem alterar a aparência operacional. A documentação técnica fica em `docs/design/STORYBOOK_CTRH_INTEGRACAO_REAL.md`; o registro de autorização é `TECH-DESIGN-002`.

O PR anterior #212 contém arquivos de exemplo do gerador e foi superado pela versão focada nos componentes reais. A execução de build e CI é obrigatória antes do merge, e a arte dos Arcos da Lapa permanece referência ainda não integrada à sidebar.
