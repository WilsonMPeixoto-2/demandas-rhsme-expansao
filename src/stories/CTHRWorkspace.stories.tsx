import { useState } from 'react';
import { MemoryRouter } from 'react-router';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { App } from '../App';
import { PasswordResetPanel } from '../components/PasswordResetPanel';
import { makeReviewServices } from './workbench/fixtures';
import './workbench/typography-polish.css';

interface WorkbenchProps {
  route: string;
  appearance: 'current' | 'polished';
  scenario: 'complete' | 'empty';
  authenticated: boolean;
  recovery: boolean;
}
function Session({ route, scenario, authenticated, recovery }: Omit<WorkbenchProps, 'appearance'>) {
  const [services] = useState(() => makeReviewServices(scenario, authenticated));
  if (recovery) return <PasswordResetPanel state="ready" loading={false} onUpdatePassword={async () => undefined} onBackToLogin={() => undefined} />;
  return <MemoryRouter initialEntries={[route]}><App services={services} telemetry={false} /></MemoryRouter>;
}
function WorkspaceWorkbench(props: WorkbenchProps) {
  const { appearance, route, scenario, authenticated, recovery } = props;
  return (
    <div data-cthr-review={appearance}>
      <div className="cthr-review-banner" role="note">
        <span><strong>LABORATÓRIO VISUAL · DADOS FICTÍCIOS</strong> Nenhuma conexão ao banco institucional.</span>
        <span>{appearance === 'polished' ? 'Proposta de polimento' : 'Referência atual'}</span>
      </div>
      <Session key={[route, scenario, authenticated, recovery].join(':')} route={route} scenario={scenario} authenticated={authenticated} recovery={recovery} />
    </div>
  );
}
const meta = {
  title: 'Fluxo CTRH/Ateliê visual/Telas reais',
  component: WorkspaceWorkbench,
  parameters: { layout: 'fullscreen', docs: { disable: true } },
  args: { route: '/', appearance: 'polished', scenario: 'complete', authenticated: true, recovery: false },
  argTypes: {
    appearance: { control: 'inline-radio', options: ['current', 'polished'] },
    scenario: { control: 'inline-radio', options: ['complete', 'empty'] },
    route: { control: 'select', options: ['/', '/demandas', '/minhas-demandas', '/admin', '/demandas/1'] },
    authenticated: { control: 'boolean' },
    recovery: { control: 'boolean' },
  },
} satisfies Meta<typeof WorkspaceWorkbench>;
export default meta;
type Story = StoryObj<typeof meta>;
export const RadarAtual: Story = { args: { appearance: 'current' } };
export const RadarPolido: Story = {};
export const CarteiraAtual: Story = { args: { route: '/demandas', appearance: 'current' } };
export const CarteiraPolida: Story = { args: { route: '/demandas' } };
export const CarteiraPessoal: Story = { args: { route: '/minhas-demandas' } };
export const Administracao: Story = { args: { route: '/admin' } };
export const PainelDetalhes: Story = { args: { route: '/demandas/1' } };
export const CarteiraVazia: Story = { args: { route: '/demandas', scenario: 'empty' } };
export const LoginCanonico: Story = { args: { authenticated: false, appearance: 'current' } };
export const RecuperacaoDeSenha: Story = { args: { authenticated: false, recovery: true } };
