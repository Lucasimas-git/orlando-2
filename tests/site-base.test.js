import { describe, expect, it } from 'vitest';
import { normalizeBase, resolveSiteBase } from '../scripts/site-base.mjs';

describe('resolveSiteBase', () => {
  it('usa a raiz em desenvolvimento', () => {
    expect(resolveSiteBase({})).toBe('/');
  });

  it('detecta GitHub Project Pages pelo nome do repositório', () => {
    expect(
      resolveSiteBase({
        GITHUB_ACTIONS: 'true',
        GITHUB_REPOSITORY: 'lucasimas-git/orlando-2',
      }),
    ).toBe('/orlando-2/');
  });

  it('mantém GitHub User Pages na raiz', () => {
    expect(
      resolveSiteBase({
        GITHUB_ACTIONS: 'true',
        GITHUB_REPOSITORY: 'lucasimas-git/lucasimas-git.github.io',
      }),
    ).toBe('/');
  });

  it('usa a raiz quando o identificador do repositório é incompleto', () => {
    expect(resolveSiteBase({ GITHUB_ACTIONS: 'true', GITHUB_REPOSITORY: 'invalido' })).toBe('/');
  });

  it('respeita o override e normaliza barras', () => {
    expect(resolveSiteBase({ SITE_BASE: '///cardapio///' })).toBe('/cardapio/');
    expect(normalizeBase(' / ')).toBe('/');
  });
});
