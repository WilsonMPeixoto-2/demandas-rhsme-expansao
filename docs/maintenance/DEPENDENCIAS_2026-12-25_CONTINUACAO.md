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


## docgen-security

Override exclusivo do consumidor `@storybook/react-vite` para seu plugin transitivo `@joshwooding/vite-plugin-react-docgen-typescript` 0.7.0 → 0.9.1. As últimas linhas de manutenção disponíveis de glob 13 (13.0.7) e minimatch 10 (10.2.6) não eliminam os dois alertas moderados. A versão oficial 0.9.1 do plugin substituiu glob por tinyglobby; a linha 0.8/0.9 mantém o modo legado padrão, a API utilizada pelo Storybook e peers compatíveis com Vite 8, TypeScript 6 e Node 24. Referência: [changelog upstream](https://github.com/joshwooding/vite-plugin-react-docgen-typescript/releases). Override fora do intervalo original ^0.7.0 aceito exclusivamente no consumidor, não globalmente, mediante verificação específica.
- npm ci e audit no novo grafo: 0 vulnerabilidades (antes 2 moderadas no snapshot router).
- Assinaturas: 665 pacotes verificados, 230 atestações.
- Storybook padrão e build com backend TypeScript docgen explicitamente forçado em configuração temporária externa: aprovados, 6 stories nos dois índices e metadados __docgenInfo reais em BrandLogo e SidebarNavIcon. Nenhuma alteração na configuração do Storybook do produto.
- Nenhuma dependência de produto direta, dado, regra, interface, telemetria, banco ou produção alterada. Reversão somente do override, package-lock e registro.

- RED: antes da adequação do teste, `test:dependency-compat` tinha 4/5 cenários aprovados e falhava somente em `require('minimatch')` na raiz (MODULE_NOT_FOUND). `git grep` restrito a src/scripts/tests/.storybook/package.json comprovou que não existe uso funcional dessa resolução: era exclusiva da asserção que pressupunha hoisting do transitivo de glob.
- GREEN: o teste mantém contraexemplos positivo/negativo para as resoluções pelos consumidores concretos readdir-glob e typescript-eslint; acrescenta uma prova para **cada uma das 7 instalações de minimatch** no lockfile (majors 3, 5, 11), exercitando o mesmo padrão e a mesma contraprova sem inventar dependência direta. Mantidos integralmente os testes de múltiplas linhas e limites de brace-expansion e serialização ExcelJS. Resultado 6/6, sem ignorar falha nem desativar gate.
- Navegação real nos builds Storybook padrão/forçado via Chromium alternativo: logo oficial carregou com naturalWidth 900 e 6 stories em cada índice, zero erros de página. Build forçado foi apenas verificação externa do backend, sem modificação permanente de configuração.
