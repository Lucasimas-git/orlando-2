/**
 * Resolve o caminho-base do site sem amarrar o código ao nome de um repositório.
 *
 * - desenvolvimento e domínio próprio: `/`
 * - GitHub Project Pages: `/<nome-do-repositorio>/`
 * - override manual: `SITE_BASE=/caminho/`
 */
export function resolveSiteBase(environment = process.env) {
  if (environment.SITE_BASE) return normalizeBase(environment.SITE_BASE);

  if (environment.GITHUB_ACTIONS === 'true' && environment.GITHUB_REPOSITORY) {
    const [owner, repository] = environment.GITHUB_REPOSITORY.split('/');
    if (!repository) return '/';

    // Repositórios de página de usuário já vivem na raiz do domínio.
    if (repository.toLowerCase() === `${owner}.github.io`.toLowerCase()) return '/';

    return normalizeBase(repository);
  }

  return '/';
}

export function normalizeBase(value) {
  const clean = String(value)
    .trim()
    .replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}/` : '/';
}
