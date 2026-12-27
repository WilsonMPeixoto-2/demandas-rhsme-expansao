# Manutenção focal Radix e ciclo de vida dos diálogos — 27/12/2026

Base main `5bfc36248515ed591e4a8092b1cc1a345cc074c2`, PR #271 (TanStack já integrado). Continuação autorizada da manutenção segura. Sem alteração de negócio, banco, permissões, estilos/arte, migrations, dados reais ou gates.

## Versões e diagnóstico

- `@radix-ui/react-dialog` 1.3.1 → 1.3.8; `@radix-ui/react-alert-dialog` 1.2.1 → 1.2.8; `@radix-ui/react-dropdown-menu` 2.2.1 → 2.3.3. Atualização conjunta mantém dependências de contexto, foco, dismissable-layer e portal deduplicadas. Fontes: [notas Radix](https://www.radix-ui.com/primitives/docs/overview/releases) e código distribuído pelo registry npm.
- RED em Chromium 161.0.8219.4: 3/6 cenários passaram; falharam edição sobre drawer, descarte sobre edição e Nova Demanda → Cancelar → menu. A API nova registra portais descendentes na árvore React; modais modelados como irmãos ficavam simultaneamente ocultos da árvore acessível apesar de visualmente presentes. A causa não é z-index.
- O caso Nova Demanda não era vazamento de `aria-hidden`: a confirmação era aberta por falso `isDirty=true`, com `dirtyFields={}` e campos DOM vazios `''` versus defaults `undefined`. A confirmação, ao descartar, liberava perfeitamente sidebar, scroll e pointer-events. O ajuste normaliza apenas representação vazia de tipo, status e situação do prazo final, preservando a obrigatoriedade de todos no schema.
- O foco também era perdido ao carregar um modal lazy via Suspense; no autofocus, `document.activeElement` já era body. Sem Dialog.Trigger, o foco do Radix não possui alvo. A solução registra o elemento no evento de abertura, usa callbacks oficiais e recupera a chave estável se o elemento foi remontado; título da área é fallback somente quando acessível/visível. Confirmações internas continuam capturando o controle ativo. Sem manipulação manual dos atributos de acessibilidade.

## Alteração

Modais contextuais de demanda renderizados como descendentes do conteúdo do drawer quando ele está aberto e no fluxo original independente quando chamados pela tabela. Confirmações e aviso de prazo pertencem ao AppDialog que os abriu. Portais continuam montados no body; não houve alteração de aparência ou supressão de modal/trap. Atalho Ctrl+K fica restrito à interface sem modal/drawer ativo. O proprietário lógico do modal é fixado na abertura, preservando formulário não salvo quando Back/Forward muda a rota; a seleção só acompanha a nova rota após resolver o modal. Drawer conserva AnimatePresence, transição e forceMount; a evidência isolada não atribuiu o problema a essa implementação.

## Evidências e rollback

- GREEN após composição e normalização: 20/20 testes focais desktop/mobile, abrangendo menu, formulários e acessibilidade.
- Retorno de foco via teclado ao abrir/fechar Nova Demanda, alteração e retorno a valor inicial, confirmação real; confirmação → editor → drawer → acionador; dropdown → modal → acionador. Evidências da rodada final no PR. Validação somente local sintética e CI.
- Reverter o PR completo (lockfile, composição/foco e documentação) se necessário. Não separar versões Radix de modo a duplicar primitivas críticas nem reverter só a estrutura de portais.
- Fora de escopo: alinhamento futuro de @types/node 26 com Node runtime 24; não foi alterado.
