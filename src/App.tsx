import { HashRouter, Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';
import Layout, { paths } from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import { ThemeProvider } from './contexts/ThemeContext';

function HomeRoute() {
  const navigate = useNavigate();
  return <HomePage onNavigate={page => navigate(paths[page])} onOpenProject={id => navigate(`/projetos/${id}`)} />;
}
function ProjectsRoute() {
  const navigate = useNavigate();
  return <ProjectsPage onOpenProject={id => navigate(`/projetos/${id}`)} />;
}
function DetailRoute() {
  const navigate = useNavigate();
  const { id } = useParams();
  return <ProjectDetailPage projectId={id ?? ''} onBack={() => navigate('/projetos')} onOpenProject={id => navigate(`/projetos/${id}`)} />;
}
function NotFound() {
  return <section className="mx-auto max-w-5xl px-6 py-40"><h1 className="text-3xl">Página não encontrada</h1><Link to="/" className="underline">Voltar ao início</Link></section>;
}
export default function App() {
  return <ThemeProvider><HashRouter><Routes><Route element={<Layout />}>
    <Route index element={<HomeRoute />} />
    <Route path="sobre" element={<AboutPage />} />
    <Route path="projetos" element={<ProjectsRoute />} />
    <Route path="projetos/:id" element={<DetailRoute />} />
    <Route path="*" element={<NotFound />} />
  </Route></Routes></HashRouter></ThemeProvider>;
}
