# Manutenção de dependências — lote de desenvolvimento de 25/12/2026

Autorização de escopo: responsável pelo produto solicitou em 25/12/2026 nova rodada de atualização das dependências dos projetos existentes, exceto RADARPDDE. Este candidato CTRH é restrito à manutenção técnica de ferramentas de desenvolvimento; não autoriza integração, deploy, mudanças de comportamento, migrations, banco, RLS, dados, telemetria ou alteração artística. Base main `d1498d630f827712933cdf6a22254e9ef9d3234c`; consulta direta ao registry npm, Node 24.24.0/npm 11.21.3. Sem flag de força, sem remoção de gates e sem modificações em código de produto.

## Atualizações diretas

| Pacote | Antes | Depois |
|---|---|---|
| `@playwright/test` | 1.65.1 | 1.66.1 |
| `@storybook/addon-a11y` | 10.6.9 | 10.6.11 |
| `@storybook/addon-docs` | 10.6.9 | 10.6.11 |
| `@storybook/react-vite` | 10.6.9 | 10.6.11 |
| `@testing-library/user-event` | 14.6.13 | 14.6.15 |
| `@types/node` | 26.6.11 | 26.6.12 |
| `@types/react` | 19.3.3 | 19.3.4 |
| `@vitejs/plugin-react` | 6.3.0 | 6.4.0 |
| `globals` | 17.14.0 | 17.15.1 |
| `jsdom` | 31.0.1 | 31.3.0 |
| `knip` | 6.48.0 | 6.58.0 |
| `storybook` | 10.6.9 | 10.6.11 |
| `typescript-eslint` | 8.74.0 | 8.77.0 |
| `vite` | 8.4.0 | 8.4.6 |

Também foram atualizados transitivos compatíveis (incluindo cross-spawn, semver, ws e glob). Auditoria npm inicial: 30 alertas (11 críticos, 4 altos, 15 moderados); candidato final: 4 (2 altos, 2 moderados, nenhum crítico). Os dois altos decorrem do acoplamento ExcelJS 4.4.0 → unzipper 0.10.14 e advisory de zip traversal até 0.12.4. O npm sugeriu downgrade de ExcelJS para 1.7.0, uma alternativa recusada por incompatibilidade; a modernização dessa cadeia exige investigação isolada. Permanecem moderados de glob/minimatch por restrições de versão do consumidor Storybook. Não forçar major de transitivo. Não declarar gate integral verde enquanto o audit alto está aberto.

## Evidências e homologação

- `npm ci` no lockfile regenerado, `npm run test:dependency-compat`, `check:docs`, `lint`, `test:coverage` (379 testes/84 arquivos), `build`, `check:bundle`, `check:public-bundle`, `check:dev-only-tools`, análise diagnóstica Knip: aprovados no candidato final.
- Assinaturas registry verificadas no candidato intermediário (681 assinaturas e 217 atestações); repetir para o lockfile final.
- Storybook build passou com adaptação externa de ambiente apenas para fallback de `os.networkInterfaces` (sistema bloqueia a enumeração de NICs) e telemetria desabilitada. Nenhum shim incorporado ao repositório.
- O Chromium padrão do Playwright não pôde ser baixado do CDN nesta sessão; execução E2E alternativa com Chromium 158 empacotado pelo npm; CI original obrigatório. Nenhum teste ou limite foi alterado.
- Atualizações de SDK Supabase, fluxo de dados/cache, tabelas, formulários, navegação e primitivas de UI são frentes separadas. ESLint 10 e TypeScript 7 demandam revisão de compatibilidade, Node types na linha atual e Storybook 11/fast-check 5/motion 15/fontsource 6 são majors fora deste lote.

Impacto Trilho A/B: nenhum comportamento, dado ou fluxo operacional alterado. Rollback: revert exclusivo de manifests, lockfile e registro documental. Publicação não autorizada.
