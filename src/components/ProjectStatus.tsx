import Button from './Button';
export default function ProjectStatus({ loading, error, retry, empty = false }: { loading: boolean; error: string; retry: () => void; empty?: boolean }) {
  if (loading) return <p role="status" className="py-6 text-sm text-[var(--secondary-3)]">Carregando projetos…</p>;
  if (error) return <div role="alert" className="space-y-3 py-6 text-sm"><p>{error}</p><Button onClick={retry}>Tentar novamente</Button></div>;
  if (empty) return <p className="py-6 text-sm text-[var(--secondary-3)]">Nenhum projeto disponível.</p>;
  return null;
}
