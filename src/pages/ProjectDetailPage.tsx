import Button from "../components/Button";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useProjects } from "../hooks/useProjects";
import ProjectStatus from "../components/ProjectStatus";
import ImageSlot from "../components/ImageSlot";

interface ProjectDetailPageProps {
  projectId: string;
  onBack: () => void;
  onOpenProject: (id: string) => void;
}

export default function ProjectDetailPage({
  projectId,
  onBack,
  onOpenProject,
}: ProjectDetailPageProps) {
  const { projects, loading, error, retry } = useProjects();
  const index = projects.findIndex((p) => p.id === projectId);
  const project = projects[index];
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  if (loading || error) return <section className="mx-auto max-w-5xl px-6 py-40"><ProjectStatus loading={loading} error={error} retry={retry} /></section>;
  if (!project) return <section className="mx-auto max-w-5xl px-6 py-40"><h1 className="text-3xl">Projeto não encontrado</h1><Link className="underline" to="/projetos">Voltar aos projetos</Link></section>;

  return (
    <div>
      {/* Top bar */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "100px 24px 0",
        }}
      >
        <Button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            color: "var(--secondary-muted)",
            padding: 0,
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 64,
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--text)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--secondary-muted)")}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Voltar para projetos
        </Button>

        {/* Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 48,
            alignItems: "end",
            marginBottom: 64,
          }}
          className="detail-header"
        >
          <div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                color: "var(--muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              {project.category} · {project.year}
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
              {project.title}
            </h1>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                color: "var(--secondary-2)",
                lineHeight: 1.7,
                maxWidth: 560,
              }}
            >
              {project.description}
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "flex-end" }}>
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 11,
                  color: "var(--secondary-muted)",
                  padding: "6px 12px",
                  border: "1px solid var(--border-soft)",
                  borderRadius: 3,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero image */}
      <div
        style={{
          width: "100%",
          aspectRatio: "21/9",
          overflow: "hidden",
          backgroundColor: "var(--surface)",
          marginBottom: 1,
        }}
      >
        <ImageSlot
          src={project.image}
          alt={project.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "brightness(0.96)" }}
        />
      </div>

      {/* Content sections */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Context + Process */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 1,
            borderTop: "1px solid var(--border-subtle)",
            borderBottom: "1px solid var(--border-subtle)",
            margin: "80px 0",
          }}
          className="detail-content-grid"
        >
          <div style={{ padding: "48px 0 48px 0", paddingRight: 64 }}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                color: "var(--muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              Contexto
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                color: "var(--secondary-3)",
                lineHeight: 1.8,
              }}
            >
              {project.context}
            </p>
          </div>
          <div
            style={{
              padding: "48px 0 48px 64px",
              borderLeft: "1px solid var(--border-subtle)",
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                color: "var(--muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              Processo
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {project.process.map((step, i) => (
                <div key={step.step} style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 16 }}>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 10,
                      color: "var(--detail-strong)",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      paddingTop: 3,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 14,
                        fontWeight: 500,
                        color: "var(--secondary-5)",
                        marginBottom: 4,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {step.step}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 13,
                        color: "var(--secondary)",
                        lineHeight: 1.65,
                      }}
                    >
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mockups */}
        <section style={{ marginBottom: 80 }}>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 11,
              color: "var(--muted)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 32,
            }}
          >
            Visual
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {project.mockups.map((mockup, i) => (
              <div
                key={i}
                style={{
                  width: "100%",
                  aspectRatio: "16/9",
                  overflow: "hidden",
                  backgroundColor: "var(--surface)",
                  borderRadius: i === 0 ? "4px 4px 0 0" : i === project.mockups.length - 1 ? "0 0 4px 4px" : "0",
                }}
              >
                <ImageSlot
                  src={mockup.src}
                  alt={mockup.alt}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    filter: "brightness(0.98)",
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Learnings */}
        <section
          style={{
            borderTop: "1px solid var(--border-subtle)",
            paddingTop: 64,
            paddingBottom: 80,
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 11,
              color: "var(--muted)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 40,
            }}
          >
            Resultados e aprendizados
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {project.learnings.map((learning, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "40px 1fr",
                  gap: 24,
                  maxWidth: 720,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 10,
                    color: "var(--detail-strong)",
                    paddingTop: 3,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 15,
                    color: "var(--secondary-3)",
                    lineHeight: 1.75,
                  }}
                >
                  {learning}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Prev / Next */}
      <div
        style={{
          borderTop: "1px solid var(--border-subtle)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
        }}
        className="prev-next"
      >
        {prev ? (
          <NavButton
            label="Projeto anterior"
            title={prev.title}
            category={prev.category}
            onClick={() => { onOpenProject(prev.id); window.scrollTo({ top: 0 }); }}
            direction="prev"
          />
        ) : (
          <div />
        )}
        {next ? (
          <NavButton
            label="Próximo projeto"
            title={next.title}
            category={next.category}
            onClick={() => { onOpenProject(next.id); window.scrollTo({ top: 0 }); }}
            direction="next"
          />
        ) : (
          <div />
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .detail-header { grid-template-columns: 1fr !important; }
          .detail-content-grid { grid-template-columns: 1fr !important; }
          .detail-content-grid > div:last-child { border-left: none !important; padding-left: 0 !important; border-top: 1px solid var(--border-subtle); }
          .prev-next { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function NavButton({
  label,
  title,
  category,
  onClick,
  direction,
}: {
  label: string;
  title: string;
  category: string;
  onClick: () => void;
  direction: "prev" | "next";
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "var(--hover-surface)" : "transparent",
        border: "none",
        cursor: "pointer",
        padding: "40px 40px",
        textAlign: direction === "prev" ? "left" : "right",
        borderRight: direction === "prev" ? "1px solid var(--border-subtle)" : "none",
        transition: "background 0.15s",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        alignItems: direction === "prev" ? "flex-start" : "flex-end",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexDirection: direction === "prev" ? "row" : "row-reverse" }}>
        {direction === "prev" ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--secondary-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--secondary-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        )}
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {label}
        </span>
      </div>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 18,
          fontWeight: 500,
          color: hovered ? "var(--text)" : "var(--secondary-3)",
          letterSpacing: "-0.02em",
          transition: "color 0.15s",
        }}
      >
        {title}
      </p>
      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: "var(--muted)" }}>{category}</span>
    </Button>
  );
}
