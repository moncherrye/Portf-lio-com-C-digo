// Serviço de leitura: valida e carrega os estudos de caso via HTTP.
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const strings = value => Array.isArray(value) && value.every(nonempty);
const validImage = value => typeof value === 'string' && (value === '' || /^https:\/\//i.test(value) || /^(?:\.\/)?images\//.test(value));
function validProject(p) {
  return p && typeof p === 'object' && typeof p.id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id)
    && ['title', 'category', 'year', 'description', 'context'].every(key => nonempty(p[key]))
    && strings(p.tags) && validImage(p.image) && strings(p.learnings)
    && Array.isArray(p.process) && p.process.every(s => s && nonempty(s.step) && nonempty(s.detail))
    && Array.isArray(p.mockups) && p.mockups.every(m => m && validImage(m.src) && nonempty(m.alt));
}
/** @param {string} endpoint @param {AbortSignal} [signal] @returns {Promise<import('../data/projects').Project[]>} */
export async function fetchProjects(endpoint, signal) {
  const response = await fetch(endpoint, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Não foi possível carregar os projetos (${response.status}).`);
  const data = await response.json();
  if (!Array.isArray(data) || !data.every(validProject) || new Set(data.map(p => p.id)).size !== data.length) {
    throw new Error('Resposta inesperada da API de projetos.');
  }
  return data;
}
