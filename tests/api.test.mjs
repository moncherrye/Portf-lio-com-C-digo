import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fetchProjects } from '../src/services/api.js';
const endpoint = './api/projects.json';
const projects = JSON.parse(await readFile(new URL('../public/api/projects.json', import.meta.url), 'utf8'));
test('carrega os dois projetos reais e os placeholders', async t => {
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, endpoint); assert.equal(options.headers.Accept, 'application/json');
    return new Response(JSON.stringify(projects), { status: 200 });
  });
  assert.deepEqual(await fetchProjects(endpoint), projects);
  assert.equal(projects.length, 2);
});
test('trata erro HTTP', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 500 }));
  await assert.rejects(fetchProjects(endpoint), /500/);
});
test('rejeita resposta fora do formato esperado', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response('{}', { status: 200 }));
  await assert.rejects(fetchProjects(endpoint), /Resposta inesperada/);
});
test('rejeita projeto incompleto', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify([{ id: 'incompleto' }]), { status: 200 }));
  await assert.rejects(fetchProjects(endpoint), /Resposta inesperada/);
});
test('rejeita identificadores duplicados', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify([projects[0], projects[0]]), { status: 200 }));
  await assert.rejects(fetchProjects(endpoint), /Resposta inesperada/);
});
