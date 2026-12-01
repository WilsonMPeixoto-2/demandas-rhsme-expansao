import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import './workbench/financial-exploration.css';

const groups = [
  { name: 'Formação e desenvolvimento', planned: 90000, executed: 67500 },
  { name: 'Serviços de apoio', planned: 68000, executed: 53000 },
  { name: 'Materiais e recursos', planned: 52000, executed: 34000 },
  { name: 'Outras ações', planned: 30000, executed: 18000 },
] as const;
const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const percent = (value: number) => value.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';

function FinanceExploration() {
  const [group, setGroup] = useState('all');
  const visible = groups.filter((item) => group === 'all' || group === item.name);
  const planned = visible.reduce((sum, item) => sum + item.planned, 0);
  const executed = visible.reduce((sum, item) => sum + item.executed, 0);
  const remaining = planned - executed;
  const ratio = planned ? executed / planned * 100 : 0;
  return (
    <main className="finance-exploration">
      <header className="finance-hero">
        <div>
          <p className="finance-eyebrow">ATELIÊ VISUAL / PROVA DE CONCEITO</p>
          <h1>Informações financeiras</h1>
          <p>Experimento de comunicação visual, sem vínculo com o modelo de dados do CTRH.</p>
        </div>
        <label className="finance-filter">Recorte demonstrativo
          <select value={group} onChange={(event) => setGroup(event.target.value)}>
            <option value="all">Todas as categorias</option>
            {groups.map((item) => <option key={item.name}>{item.name}</option>)}
          </select>
        </label>
      </header>
      <p className="finance-demo-note" role="note"><strong>Dados 100% fictícios.</strong> Valores ilustrativos; não representam orçamento, execução ou prestação de contas da SME.</p>
      <div className="finance-kpis" aria-label="Indicadores financeiros ilustrativos">
        <article><span>Valor previsto</span><strong>{money(planned)}</strong><small>Base do cenário</small></article>
        <article className="finance-executed"><span>Valor executado</span><strong>{money(executed)}</strong><small>Montante ilustrativo realizado</small></article>
        <article><span>Diferença não executada</span><strong>{money(remaining)}</strong><small>Previsto menos executado</small></article>
        <article className="finance-ratio"><span>Execução do previsto</span><strong>{percent(ratio)}</strong><div className="finance-track" role="progressbar" aria-label="Execução do previsto" aria-valuenow={ratio} aria-valuemin={0} aria-valuemax={100}><span style={{width:ratio+'%'}} /></div></article>
      </div>
      <div className="finance-grid">
        <section className="finance-card" aria-labelledby="finance-categories">
          <div className="finance-section-heading"><div><h2 id="finance-categories">Execução por categoria</h2><p>Comparação proporcional ao valor previsto de cada categoria.</p></div></div>
          <div className="finance-legend"><span><i className="finance-key finance-key-executed" /> Executado</span><span><i className="finance-key" /> Não executado</span></div>
          {visible.map((item) => <div className="finance-bar-row" key={item.name}>
            <div className="finance-bar-label"><strong>{item.name}</strong><span>{percent(item.executed/item.planned*100)}</span></div>
            <div className="finance-track" aria-hidden="true"><span style={{width: (item.executed/item.planned*100)+'%'}} /></div>
            <div className="finance-bar-label finance-secondary"><span>{money(item.executed)} executados</span><span>{money(item.planned)} previstos</span></div>
          </div>)}
        </section>
        <section className="finance-card finance-summary" aria-labelledby="finance-summary">
          <h2 id="finance-summary">Leitura do conjunto</h2>
          <div className="finance-donut" style={{background: 'conic-gradient(#26746f 0 '+ratio+'%, #dbe5eb '+ratio+'% 100%)'}} aria-hidden="true"><div><strong>{percent(ratio)}</strong><span>executado</span></div></div>
          <dl><div><dt>Executado</dt><dd>{money(executed)}</dd></div><div><dt>Não executado</dt><dd>{money(remaining)}</dd></div></dl>
          <p>O percentual descreve somente a relação aritmética entre valores fictícios, não regularidade ou qualidade da execução.</p>
        </section>
      </div>
      <section className="finance-card finance-detail"><h2>Composição dos valores</h2><p>As mesmas informações do gráfico, disponíveis em formato tabular.</p>
        <div className="finance-table-scroll"><table><thead><tr><th scope="col">Categoria</th><th scope="col">Previsto</th><th scope="col">Executado</th><th scope="col">Diferença</th><th scope="col">Execução</th></tr></thead><tbody>
          {visible.map((item) => <tr key={item.name}><th scope="row">{item.name}</th><td>{money(item.planned)}</td><td>{money(item.executed)}</td><td>{money(item.planned-item.executed)}</td><td>{percent(item.executed/item.planned*100)}</td></tr>)}
        </tbody><tfoot><tr><th scope="row">Total do recorte</th><td>{money(planned)}</td><td>{money(executed)}</td><td>{money(remaining)}</td><td>{percent(ratio)}</td></tr></tfoot></table></div>
      </section>
    </main>
  );
}
const meta = { title: 'Fluxo CTRH/Ateliê visual/Explorações financeiras', component: FinanceExploration, parameters: { layout: 'fullscreen', docs: { disable: true } } } satisfies Meta<typeof FinanceExploration>;
export default meta;
type Story = StoryObj<typeof meta>;
export const PainelIlustrativo: Story = {};
