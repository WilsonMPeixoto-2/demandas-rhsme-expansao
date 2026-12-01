import { demoDemandas } from '../../data/demoDemandas';
import type { AppServices } from '../../services/createAppServices';
import type { AuthService, ProfilesService } from '../../services/contracts';
import { LocalDemandasRepository } from '../../services/localDemandasRepository';
import type { AppUser, ComentarioHistorico, Demanda, DemandStatus, PerfilUsuario } from '../../types';

/** Dados inteiramente sintéticos, exclusivos da bancada de revisão. */
export const REVIEW_PROFILES: readonly PerfilUsuario[] = [
  { id: '00000000-0000-4000-8000-000000000101', nome: 'Analista demonstração A', email: 'demo-a@rioeduca.net', setor: 'Equipe A (simulada)', nivel: 'administrador', status: 'ativo' },
  { id: '00000000-0000-4000-8000-000000000102', nome: 'Analista demonstração B', email: 'demo-b@rioeduca.net', setor: 'Equipe B (simulada)', nivel: 'editor', status: 'ativo' },
  { id: '00000000-0000-4000-8000-000000000103', nome: 'Analista demonstração C', email: 'demo-c@rioeduca.net', setor: 'Equipe C (simulada)', nivel: 'leitor', status: 'ativo' },
  { id: '00000000-0000-4000-8000-000000000104', nome: 'Solicitante demonstração D', email: 'demo-d@rioeduca.net', setor: 'Equipe A (simulada)', nivel: 'editor', status: 'pendente' },
];
const statuses: readonly DemandStatus[] = [
  'Aguardando Andamento', 'Aguardando Andamento', 'Tramitado', 'Tramitado',
  'Para Assinatura', 'Ajustar', 'Sobrestado', 'Encerrado',
];
const subjects = [
  'Conferência de documentação funcional',
  'Análise de solicitação de movimentação',
  'Complementação de expediente administrativo',
  'Acompanhamento de retorno de outro setor',
  'Revisão de informações cadastrais',
  'Organização de documentação para assinatura',
  'Verificação de providência pendente',
  'Registro de encaminhamento concluído',
];
function day(base: Date, offset: number): string {
  const value = new Date(base);
  value.setDate(value.getDate() + offset);
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(value);
}
function isoDay(base: Date, offset: number): string {
  const value = new Date(base);
  value.setDate(value.getDate() + offset);
  return value.toISOString();
}
export function makeReviewFixtures(scenario: 'complete' | 'empty' = 'complete', base = new Date()) {
  const demandas: Demanda[] = [];
  const historico: ComentarioHistorico[] = [];
  if (scenario === 'empty') return { demandas, historico };
  for (let index = 0; index < 96; index += 1) {
    const template = demoDemandas[index % demoDemandas.length];
    const profile = REVIEW_PROFILES[index % 3];
    const responsible = index % 11 === 0 ? null : profile;
    const offset = (index % 31) - 10;
    const missingInternal = index % 9 === 0;
    const missingFinal = index % 13 === 0;
    const status = statuses[index % statuses.length];
    const demanda: Demanda = {
      ...template, id: index + 1, numero: 'DEMO-' + String(index + 1).padStart(4, '0'),
      assunto: subjects[index % subjects.length] + ' — exemplo ' + String(index + 1).padStart(2, '0'),
      status, responsavelId: responsible?.id ?? null, responsavel: responsible?.nome ?? '',
      setor: profile.setor, limite1: missingInternal ? '' : day(base, offset - 3),
      limite1Situacao: missingInternal ? 'nao_informado' : 'definido',
      limite2: missingFinal ? '' : day(base, offset), limite2Situacao: missingFinal ? 'nao_informado' : 'definido',
      limite1Justificativa: '', limite2Justificativa: '', proximaAcao: status === 'Encerrado' || index % 7 === 0 ? '' : 'Conferir documentação e registrar encaminhamento',
      proximaAcaoEm: status === 'Encerrado' || index % 7 === 0 ? '' : day(base, offset - 1),
      origem: index % 9 === 0 ? 'legado' : 'sistema', linkOrigem: '',
      deletedAt: '', deletedBy: null, deletionReason: '', createdAt: isoDay(base, -70 + index % 30),
      updatedAt: isoDay(base, -index % 14),
    };
    demandas.push(demanda);
    historico.push({
      id: index * 3 + 1, demandaId: demanda.id, data_hora: demanda.createdAt,
      tipoEvento: 'criacao', status_anterior: '', status_novo: status, setor: demanda.setor,
      comentario: 'Cadastro fictício para revisão visual.', autorId: profile.id, autorNome: profile.nome, alteracoes: [],
    }, {
      id: index * 3 + 2, demandaId: demanda.id, data_hora: demanda.updatedAt,
      tipoEvento: 'andamento', status_anterior: status, status_novo: status, setor: demanda.setor,
      comentario: 'Documentação de demonstração conferida. A próxima etapa será acompanhada pela equipe.',
      autorId: profile.id, autorNome: profile.nome, alteracoes: [],
    });
  }
  return { demandas, historico };
}

/** O adaptador não usa localStorage/sessionStorage nem credenciais do Supabase. */
export function makeReviewServices(scenario: 'complete' | 'empty', authenticated: boolean): AppServices {
  const fixture = makeReviewFixtures(scenario);
  const storage = new Map<string, string>([
    ['demandas_data', JSON.stringify(fixture.demandas)],
    ['demandas_history', JSON.stringify(fixture.historico)],
  ]);
  const repository = new LocalDemandasRepository({
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => { storage.set(key, value); },
  }, fixture.demandas);
  let profiles = REVIEW_PROFILES.map((profile) => ({ ...profile }));
  const demoUser: AppUser = { id: profiles[0].id, email: profiles[0].email, perfil: profiles[0] };
  let session: AppUser | null = authenticated ? demoUser : null;
  const listeners = new Set<(value: AppUser | null) => void>();
  const setSession = (next: AppUser | null) => {
    session = next;
    listeners.forEach((listener) => listener(next));
  };
  const auth: AuthService = {
    restore: async () => session,
    signIn: async () => { setSession(demoUser); return demoUser; },
    signOut: async () => { setSession(null); },
    requestAccess: async () => undefined,
    requestPasswordReset: async () => undefined,
    completePasswordReset: async () => undefined,
    subscribe: (listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
  };
  const profileService: ProfilesService = {
    list: async () => profiles.map((profile) => ({ ...profile })),
    listMinimal: async () => profiles.filter((profile) => profile.status === 'ativo').map(({ id, nome, setor }) => ({ id, nome, setor })),
    updateAccess: async (id, patch) => { profiles = profiles.map((profile) => profile.id === id ? { ...profile, ...patch } : profile); },
  };
  // Simula a experiência autenticada e as permissões reais da aplicação;
  // todos os serviços são injetados em memória, nunca é criado um cliente Supabase.
  return { mode: 'supabase', auth, demandas: repository, profiles: profileService };
}
