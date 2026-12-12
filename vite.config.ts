import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFile } from 'node:fs/promises'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { fileURLToPath } from 'node:url'

function projectsApi(): Plugin {
  const file = fileURLToPath(new URL('./public/api/projects.json', import.meta.url));
  const handler = (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (req.url?.split('?')[0] !== '/api/projects.json') return next();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.statusCode = 405; res.setHeader('Allow', 'GET, HEAD');
      res.end(JSON.stringify({ error: 'Método não permitido.' })); return;
    }
    void readFile(file, 'utf8').then(data => { res.statusCode = 200; res.end(req.method === 'HEAD' ? undefined : data); })
      .catch(() => { res.statusCode = 500; res.end(JSON.stringify({ error: 'Não foi possível ler os projetos.' })); });
  };
  return { name: 'portfolio-projects-api', configureServer(server) { server.middlewares.use(handler); }, configurePreviewServer(server) { server.middlewares.use(handler); } };
}
export default defineConfig({ base: './', plugins: [react(), tailwindcss(), projectsApi()] });
