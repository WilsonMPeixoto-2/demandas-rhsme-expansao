# Continuação — lotes isolados de manutenção de 25/12/2026

Rodada solicitada pelo responsável pelo produto. Candidatos empilhados, reversíveis, sem alterações de comportamento de produto, dados, migrations, permissões, interface aprovada ou deploy. O lote anterior de desenvolvimento é o PR #261. Separação por risco exigida pela política de manutenção v1.1. Main permanece intocada; não há autorização de merge/publicação. As versões foram confirmadas no registry npm no início da rodada; não são mudanças de arquitetura ou novas capacidades de negócio.


## security-exceljs

Override de segurança **exclusivo** `exceljs > unzipper: 0.12.5`, fora do intervalo ^0.10.11 legado; correção do aviso Zip Slip conforme [advisory original](https://github.com/advisories/GHSA-2756-j7rr-9464). Não reduzir/sustituir ExcelJS 4.4.0. WorkbookReader streaming usa a API Parse; validar escrita/leitura normal e streaming do XLSX, auditoria e suíte exportação. Override reversível; nenhum produto ou dado alterado.
Lockfile regenerado sem force ou legacy-peer-deps; rollback por revert exclusivo deste lote.

## supabase

- `@supabase/supabase-js`: 2.119.2 → 2.121.0
Sem mudança em código de produto; validar contratos e consumidores já existentes no conjunto e CI após reconciliação da pilha.
Lockfile regenerado sem force ou legacy-peer-deps; rollback por revert exclusivo deste lote.

## cache

- `@tanstack/react-query`: 5.108.4 → 5.108.10
- `@tanstack/eslint-plugin-query`: 5.108.4 → 5.108.10
- `@tanstack/react-query-devtools`: 5.108.4 → 5.108.10
Sem mudança em código de produto; validar contratos e consumidores já existentes no conjunto e CI após reconciliação da pilha.
Lockfile regenerado sem force ou legacy-peer-deps; rollback por revert exclusivo deste lote.

## table

- `@tanstack/react-table`: 9.3.1 → 9.3.8
Sem mudança em código de produto; validar contratos e consumidores já existentes no conjunto e CI após reconciliação da pilha.
Lockfile regenerado sem force ou legacy-peer-deps; rollback por revert exclusivo deste lote.

## forms

- `@hookform/resolvers`: 7.0.9 → 7.0.29
- `react-hook-form`: 7.92.0 → 7.94.0
Sem mudança em código de produto; validar contratos e consumidores já existentes no conjunto e CI após reconciliação da pilha.
Lockfile regenerado sem force ou legacy-peer-deps; rollback por revert exclusivo deste lote.

## router

- `react-router`: 8.5.3 → 8.5.5
Sem mudança em código de produto; validar contratos e consumidores já existentes no conjunto e CI após reconciliação da pilha.
Lockfile regenerado sem force ou legacy-peer-deps; rollback por revert exclusivo deste lote.
