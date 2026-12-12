import ProjectCard from "../components/ProjectCard";
import { useProjects } from "../hooks/useProjects";
import ProjectStatus from "../components/ProjectStatus";

interface ProjectsPageProps {
  onOpenProject: (id: string) => void;
}

export default function ProjectsPage({ onOpenProject }: ProjectsPageProps) {
  const { projects, loading, error, retry } = useProjects();
  return (
    <div>
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "160px 24px 80px",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            fontWeight: 500,
            color: "var(--muted)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 40,
          }}
        >
          Projetos
        </p>
        <h1
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(36px, 5vw, 72px)",
            fontWeight: 600,
            color: "var(--text)",
            letterSpacing: "-0.04em",
            lineHeight: 1.0,
            marginBottom: 24,
          }}
        >
          O que estou
          <br />
          <span style={{ color: "var(--muted)" }}>construindo.</span>
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 15,
            color: "var(--secondary)",
            maxWidth: 480,
            lineHeight: 1.7,
          }}
        >
          Projetos acadêmicos desenvolvidos em equipe para empresas reais, unindo design de interfaces e desenvolvimento web.
        </p>
      </section>

      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "64px 24px 80px",
        }}
      >
        <ProjectStatus loading={loading} error={error} retry={retry} empty={!projects.length} />
        {projects.length > 0 && <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 1,
            backgroundColor: "var(--border-subtle)",
            border: "1px solid var(--border-subtle)",
            borderRadius: 4,
            overflow: "hidden",
          }}
          className="projects-grid"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => onOpenProject(project.id)}
            />
          ))}
        </div>}
      </section>

      <style>{`
        @media (max-width: 960px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 560px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
