import { useEffect, useState } from 'react';
import { fetchProjects } from '../services/api.js';
import type { Project } from '../data/projects';
export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError(''); setProjects([]);
    const endpoint = `${import.meta.env.BASE_URL}api/projects.json`;
    fetchProjects(endpoint, controller.signal)
      .then(data => { if (!controller.signal.aborted) setProjects(data); })
      .catch((err: unknown) => { if (!controller.signal.aborted) setError(err instanceof Error ? err.message : 'Erro ao carregar projetos.'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [attempt]);
  return { projects, loading, error, retry: () => setAttempt(n => n + 1) };
}
