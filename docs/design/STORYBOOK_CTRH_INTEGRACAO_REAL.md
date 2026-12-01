# Storybook do Fluxo CTRH — integração sobre a main atual

**Escopo:** infraestrutura transversal de visualização de componentes reais (React/Vite/TS). O candidato visual de 01/12/2026 permanece restrito ao Storybook até homologação; os estilos atuais de produção não são alterados.

## Comandos

- `npm ci`
- `npm run storybook`: bancada local em http://localhost:6006
- `npm run build-storybook`: validação da bancada em CI
- `npm run test:sidebar-visual`: captura do componente real em modo local
- `npm run test:visual-inventory`: inventário visual das telas existentes

## Histórias do produto

- `Fluxo CTRH/Navegação lateral`: importa **SiteNavigation.tsx real** e expõe os estados de seleção, permissão administrativa e colapso.
- `Fluxo CTRH/Marca vetorial existente`: importa **BrandLogo.tsx real**, com variações full, compact e symbol.

No PR #215, o Storybook importa o mesmo `SiteNavigation.tsx`, com os quatro ícones lineares e os assets estáticos de brasão e Arcos da Lapa do runtime. A bancada usa os estilos do produto, mas não substitui a inspeção do Preview autenticado nem a aprovação do usuário.

## Regras

Não copiar histórias de templates de demonstração; manter apenas componentes reais. Não instalar ícones alternativos em produção para fins comparativos. Nenhum Storybook está referenciado pelo bundle da aplicação de produção. A skill de coordenação está em `.agents/skills/impeccable-frontend-design/SKILL.md`.

**Decisão técnica:** Storybook 10.6.9 somente em devDependencies; depende do lockfile gerado e conferido por GitHub Actions. Não alterar regras de negócio, Supabase, autenticação ou design sem aprovação visual.

## Ateliê visual — 01/12/2026

Autorização do responsável: começar a etapa de aproveitamento tecnológico pelas fontes, tipografia, comunicação semântica visual, diagramação e qualidade gráfica das telas, em diálogo com a expansão do Storybook. Referências recebidas: painéis People Analytics e Liderança Carioca da Fundação João Goulart, com composição modular, indicadores, barras comparativas, proporções, tabelas e uso de azul institucional. Aproveitar a lógica de comunicação, não copiar identidade, proporções fixas de Power BI ou a apresentação móvel com área em branco.

- **Telas reais:** `CTHRWorkspace.stories.tsx` envolve o próprio App com MemoryRouter e serviços injetados; radar atual/polido, carteira atual/polida, pessoal, administração, detalhes, vazio, login canônico e recuperação de senha. A ação Nova demanda abre o formulário real; navegação e ações permanecem disponíveis.
- **Isolamento:** `workbench/fixtures.ts` gera 96 demandas, 192 históricos e quatro perfis fictícios com referências coerentes, armazenamento em Map, sessão in-memory e sem credencial ou comunicação com banco real. Telemetria desativada para a bancada. O modo de serviço simula a experiência autenticada; a faixa permanente identifica os dados como fictícios. Não utilizar a bancada no domínio de produção. As consultas administrativas passam a reutilizar o repositório injetado (o teste RED demonstrou que o componente criava outra conexão); sem alteração das regras de negócio, permissões ou SQL.
- **Paridade CSS:** Storybook importa a mesma sequência de folhas operacionais de main.tsx. O CSS experimental só é importado pela história e ativado por data-cthr-review=polished. A família declarada pelo pacote é Inter Variable, enquanto o CSS atual solicita Inter; o candidato usa o nome correto e números tabulares, com ritmo vertical mais compacto, contraste e panorama analítico claro. Marca, geometria aprovada da sidebar e login canônico preservados.
- **Exploração financeira:** história independente `CTHRFinanceExploration.stories.tsx` com valores inteiramente ilustrativos, filtro por categoria, indicadores, barras, gráfico de proporção e tabela equivalente. Não é um módulo do CTRH nem propõe alterar o schema; regras, fonte e finalidade de uma eventual capacidade financeira exigem decisão própria.
- **Validação:** `npm run build-storybook` e `node scripts/design/verify-visual-workbench.mjs`. O runner verifica navegação real, formulário, controle financeiro, ausência de chamadas externas, fontes efetivamente renderizadas por Chromium, overflow global, assets e console, com capturas em 1280, 1366, 1920, 2560 e 390 px. O workflow publica o artefato visual-workbench-evidence. As imagens são evidência de dados sintéticos, não a aplicação real autenticada.
- **Aceite:** comparar as histórias atuais e polidas, colher homologação de composição e somente então transpor CSS aprovado para os estilos de runtime por componentes, repetir gates e homologação. Não mesclar o CSS experimental na produção automaticamente. O preview dedicado, se criado, deve ser exclusivamente estático, impedir conexões externas e não promover alias de produção.

Próximos escopos separados: refinamento dos componentes e estados por superfície, revisão de iconografia em escala real, contraste e acessibilidade, tabelas/gráficos, fontes de recuperação de senha, e os demais itens da auditoria de aproveitamento tecnológico. Não substituir as decisões de produto nem criar campos financeiros na base a partir de um mockup.
