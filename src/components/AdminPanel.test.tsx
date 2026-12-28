import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { toast } from 'sonner';
import type { PerfilUsuario } from '../types';
import type { DemandasRepository } from '../services/contracts';
import {
  AdminPanel,
  analyzeAccessIntegrity,
  buildAccessBackup,
  type ServidorPerfil,
} from './AdminPanel';

vi.mock('sonner', () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
    info: vi.fn(),
  },
}));

const pending: PerfilUsuario = {
  id: 'pending-1', nome: 'Nova Servidora', email: 'nova@rioeduca.net', setor: 'CTRH',
  nivel: 'leitor', status: 'pendente',
};

const activeAdmin: PerfilUsuario = {
  id: 'admin-1', nome: 'Administradora', email: 'admin@rioeduca.net', setor: 'CTRH',
  nivel: 'administrador', status: 'ativo',
};

const servidorAdmin: ServidorPerfil = {
  id: 'admin-1', nome: 'Administradora', email: 'admin@rioeduca.net', setor: 'CTRH',
  nivel: 'Administrador', status: 'Ativo',
};

describe('AdminPanel', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  it('carrega a lixeira pelo repositório injetado, sem criar outra conexão', async () => {
    const load = vi.fn().mockResolvedValue({ demandas: [], historico: [] });
    const loadTrash = vi.fn().mockResolvedValue([]);
    const repository: DemandasRepository = {
      load, loadTrash,
      create: vi.fn(), edit: vi.fn(), registerProgress: vi.fn(),
      transitionStatus: vi.fn(), deleteLogically: vi.fn(), subscribe: vi.fn(),
    };
    render(<AdminPanel perfis={[activeAdmin]} repository={repository} />);
    await waitFor(() => expect(loadTrash).toHaveBeenCalledOnce());
    expect(load).toHaveBeenCalledOnce();
  });

  it('mantém a lista simulada quando não recebe perfis', () => {
    render(<AdminPanel />);
    expect(screen.getByText('Wilson Peixoto')).toBeInTheDocument();
    expect(screen.getByText('Demonstração')).toBeInTheDocument();
    expect(screen.getByText('teste@rioeduca.net')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /aprovar/i })).not.toBeInTheDocument();
  });

  it('edita um perfil real em formulário validado e com confirmação explícita', async () => {
    const onUpdatePerfil = vi.fn().mockResolvedValue(true);
    render(<AdminPanel perfis={[pending]} onUpdatePerfil={onUpdatePerfil} />);
    expect(screen.queryByText('Demonstração')).not.toBeInTheDocument();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /gerenciar acesso/i }));
    await user.selectOptions(screen.getByLabelText(/status do acesso/i), 'ativo');
    await user.clear(screen.getByLabelText(/^setor$/i));
    await user.type(screen.getByLabelText(/^setor$/i), 'E/CTRH');
    await user.click(screen.getByRole('button', { name: /salvar acesso/i }));

    expect(onUpdatePerfil).toHaveBeenCalledWith(pending.id, {
      nivel: 'leitor',
      status: 'ativo',
      setor: 'E/CTRH',
    });
  });

  it('mantém o formulário aberto quando a atualização administrativa é rejeitada', async () => {
    const onUpdatePerfil = vi.fn().mockResolvedValue(false);
    render(<AdminPanel perfis={[pending]} onUpdatePerfil={onUpdatePerfil} />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /gerenciar acesso/i }));
    await user.selectOptions(screen.getByLabelText(/status do acesso/i), 'ativo');
    await user.click(screen.getByRole('button', { name: /salvar acesso/i }));

    expect(onUpdatePerfil).toHaveBeenCalledOnce();
    expect(screen.getByRole('dialog', { name: /gerenciar acesso/i })).toBeInTheDocument();
  });

  it('gera backup contendo os perfis e níveis de acesso', () => {
    const backup = buildAccessBackup([servidorAdmin]);
    expect(backup.escopo).toBe('perfis_e_niveis_de_acesso');
    expect(backup.usuarios_count).toBe(1);
    expect(backup.perfis).toEqual([
      expect.objectContaining({
        id: servidorAdmin.id,
        email: servidorAdmin.email,
        nivel: 'Administrador',
        status: 'Ativo',
      }),
    ]);
  });

  it('executa de verdade a exportação pelo botão administrativo', async () => {
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    render(<AdminPanel perfis={[activeAdmin]} onUpdatePerfil={vi.fn()} />);
    await userEvent.setup().click(screen.getByRole('button', { name: /exportar cópia de segurança/i }));
    expect(click).toHaveBeenCalledOnce();
  });

  it('detecta ausência de administrador ativo na verificação de acessos', async () => {
    render(<AdminPanel perfis={[pending]} onUpdatePerfil={vi.fn()} />);
    await userEvent.setup().click(screen.getByRole('button', { name: /verificar acessos/i }));
    expect(toast.error).toHaveBeenCalledWith(
      expect.stringMatching(/verificação concluída/i),
      expect.objectContaining({ description: expect.stringMatching(/nenhum administrador ativo/i) }),
    );
  });

  it('não expõe identificadores internos nos avisos de integridade', () => {
    const report = analyzeAccessIntegrity([
      { ...servidorAdmin, id: '84d7711e-4d9f-4994-a52a-b5238ac92ae0', nome: '' },
      { ...servidorAdmin, id: '84d7711e-4d9f-4994-a52a-b5238ac92ae0', email: 'outro@rioeduca.net' },
    ]);

    expect(report.issues.join(' ')).not.toContain('84d7711e-4d9f-4994-a52a-b5238ac92ae0');
    expect(report.issues.join(' ')).toContain('identificadores duplicados');
  });

  it('considera íntegra uma lista institucional sem duplicidades e com administrador ativo', () => {
    const report = analyzeAccessIntegrity([servidorAdmin]);
    expect(report.ok).toBe(true);
    expect(report.issues).toEqual([]);
    expect(report.activeAdministrators).toBe(1);
  });
});
