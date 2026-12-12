import { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
export const paths = { home: '/', about: '/sobre', projects: '/projetos' } as const;
export default function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const currentPage = pathname.startsWith('/projetos') ? 'projects' : pathname === '/sobre' ? 'about' : 'home';
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);
  return <div className="min-h-screen bg-[var(--background)] text-[var(--text)]">
    <Header currentPage={currentPage} onNavigate={page => navigate(paths[page])} />
    <main className="min-h-screen"><Outlet /></main>
    <Footer onScrollTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
  </div>;
}
