# Manutenção focal de dependências — 27/12/2026

Base: `f40aaf43fbf6477466c6839f04856a893f58d353`. Node 24.24.0/npm 11.21.3. Escopo autorizado de manutenção segura: cache e UI, sem inserir dados, alterar regras institucionais, permissões, migrations ou configuração de produção.

## Cache (lote isolado)

- `@tanstack/react-query`, `@tanstack/react-query-devtools` e `@tanstack/eslint-plugin-query`: 5.108.10 → 5.108.11, versões exatas.
- `@tanstack/query-core` e `@tanstack/query-devtools`: alinhamento transitivo para 5.108.11.
- Lockfile npm regenerado sem `force`, sem `legacy-peer-deps` e sem alterações de outras dependências. Instalação limpa `npm ci`: 665 pacotes; auditoria: zero vulnerabilidades.
- Reversão: revert específico do lote.

## UI (não integrar neste lote)

Foram avaliados `@radix-ui/react-alert-dialog` 1.2.8, `@radix-ui/react-dialog` 1.3.8 e `@radix-ui/react-dropdown-menu` 2.3.3. O conjunto candidato atualiza dismissal/focus, portals e Floating UI e elimina a dependência aria-hidden legada. O baseline passou no teste de edição sobre drawer e no novo cenário de alerta de descarte sobreposto, em desktop e mobile. O candidato não apresentou o título acessível da edição numa execução desktop; outras execuções sofreram crashes do Chromium sob pressão de memória compartilhada, sem permitir inferência conclusiva sobre causalidade. Portanto as três versões atuais foram integralmente preservadas: 1.2.1, 1.3.1 e 2.2.1. Uma nova tentativa deve repetir a comparação isolada, capturar DOM/árvore acessível e verificar foco, Escape, bloqueio de scroll, z-index, portal, fechamento e menu; não flexibilizar o gate.
