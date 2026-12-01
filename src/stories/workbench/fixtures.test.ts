import { describe, expect, it } from 'vitest';
import { makeReviewFixtures, makeReviewServices, REVIEW_PROFILES } from './fixtures';

describe('Bancada visual com dados sintéticos', () => {
  it('preserva referências, cobertura de estados e autores sem dados institucionais', () => {
    const data = makeReviewFixtures('complete', new Date('2026-12-01T12:00:00Z'));
    expect(data.demandas).toHaveLength(96);
    expect(data.historico).toHaveLength(192);
    expect(new Set(data.demandas.map((d) => d.id)).size).toBe(96);
    expect(new Set(data.demandas.map((d) => d.status)).size).toBe(6);
    expect(data.demandas.every((d) => d.numero.startsWith('DEMO-') && d.linkOrigem === '')).toBe(true);
    expect(data.historico.every((h) => data.demandas.some((d) => d.id === h.demandaId))).toBe(true);
    expect(data.demandas.some((d) => d.responsavelId === REVIEW_PROFILES[0].id)).toBe(true);
  });
  it('isola sessões e repositórios, inclusive alterações de perfil', async () => {
    const first = makeReviewServices('complete', true);
    const second = makeReviewServices('empty', false);
    expect((await first.demandas.load()).demandas).toHaveLength(96);
    expect((await second.demandas.load()).demandas).toHaveLength(0);
    expect(await first.auth.restore()).not.toBeNull();
    expect(await second.auth.restore()).toBeNull();
    await first.profiles.updateAccess(REVIEW_PROFILES[1].id, { nivel: 'leitor' });
    expect((await first.profiles.list())[1].nivel).toBe('leitor');
    expect((await second.profiles.list())[1].nivel).toBe('editor');
    await first.auth.signOut();
    expect(await first.auth.restore()).toBeNull();
  });
});
