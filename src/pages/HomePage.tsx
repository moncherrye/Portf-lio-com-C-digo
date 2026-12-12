import { profile } from "../config/profile";
import Button from "../components/Button";
import { useState } from "react";
import type { Project } from "../data/projects";
import { useProjects } from "../hooks/useProjects";
import ProjectStatus from "../components/ProjectStatus";
import ImageSlot from "../components/ImageSlot";

type Page = "home" | "about" | "projects";

interface HomePageProps {
  onNavigate: (page: Page) => void;
  onOpenProject: (id: string) => void;
}

const techGroups = [
  {
    label: "Front-end",
    items: ["HTML5", "CSS", "JavaScript"],
  },
  {
    label: "Back-end",
    items: ["Python", "Java", "C++"],
  },
  {
    label: "Ferramentas",
    items: ["Git", "GitHub"],
  },
];

export default function HomePage({ onNavigate, onOpenProject }: HomePageProps) {
  const { projects, loading, error, retry } = useProjects();
  const featured = projects.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section
        className="home-hero"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "128px 24px 96px",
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
          Portfólio · 2026
        </p>
        <div className="hero-composition">
          <h1 className="hero-heading"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              color: "var(--text)",
              letterSpacing: "-0.045em",
              lineHeight: 1.02,
              margin: 0,
            }}
          >
            <span>Ideias</span>
            <span>transformadas</span>
            <span style={{ color: "var(--secondary-muted)" }}>em soluções</span>
          </h1>

          <div className="hero-identity">
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                color: "var(--secondary-3)",
                lineHeight: 1.7,
                maxWidth: 540,
                marginBottom: 24,
              }}
            >
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>{profile.name}</strong> — Estudante Front-end e Back-end.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <SocialIconLink
                href={profile.linkedin}
                label="LinkedIn"
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                }
              />
              <SocialIconLink
                href={profile.github}
                label="GitHub"
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                }
              />
              <SocialIconLink
                href={profile.email ? `mailto:${profile.email}` : ""}
                label="E-mail"
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                }
              />
            </div>
          </div>

          <div className="hero-profile" style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div className="hero-portrait" style={{ width: "100%", aspectRatio: "4/5", marginBottom: 24, border: "1px solid var(--border)", borderRadius: 4, overflow: "hidden" }}>
              <ImageSlot src={profile.photo} alt="Foto pessoal" portrait />
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>
              Disponível para estágio
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4ade80", display: "inline-block" }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "var(--secondary-4)" }}>
                Aberto a novas oportunidades
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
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
          Tecnologias
        </p>
        <div style={{ display: "flex", gap: 64, flexWrap: "wrap" }} className="tech-stack">
          {techGroups.map((group) => (
            <div key={group.label}>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 11,
                  color: "var(--secondary-muted)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                {group.label}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      fontWeight: 400,
                      color: "var(--secondary-4)",
                      padding: "6px 12px",
                      border: "1px solid var(--border)",
                      borderRadius: 3,
                      backgroundColor: "var(--surface)",
                      letterSpacing: "0.01em",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 48,
            flexWrap: "wrap",
            gap: 16,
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
            }}
          >
            Projetos em destaque
          </p>
          <Button
            onClick={() => onNavigate("projects")}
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
              gap: 6,
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--text)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--secondary-muted)")}
          >
            Ver todos
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </Button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <ProjectStatus loading={loading} error={error} retry={retry} empty={!featured.length} />
          {featured.map((project, i) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={i + 1}
              onClick={() => onOpenProject(project.id)}
            />
          ))}
        </div>
      </section>

      <style>{`
        .hero-composition {
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
          grid-template-areas: "heading profile" "identity profile";
          grid-template-rows: 1fr auto;
          column-gap: clamp(24px, 4vw, 56px);
          row-gap: 40px;
          align-items: start;
        }
        .hero-heading {
          grid-area: heading;
          font-size: clamp(44px, 6.35vw, 98px);
          align-self: center;
          min-width: 0;
        }
        .hero-heading span { display: block; }
        .hero-identity { grid-area: identity; align-self: end; min-width: 0; }
        .hero-profile { grid-area: profile; width: 100%; max-width: 420px; justify-self: end; }
        @media (max-width: 768px) {
          .home-hero { padding: 100px 24px 64px !important; }
          .hero-composition {
            grid-template-columns: minmax(0, 1fr);
            grid-template-areas: "heading" "identity" "profile";
            grid-template-rows: auto;
            row-gap: 32px;
          }
          .hero-heading { font-size: clamp(38px, 9vw, 70px); }
          .hero-profile { justify-self: start; }
        }
        @media (max-width: 360px) {
          .hero-heading { font-size: clamp(30px, 10vw, 36px); }
        }
      `}</style>
    </div>
  );
}

function ProjectRow({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "48px 1fr auto",
        alignItems: "center",
        gap: 24,
        padding: "24px 0",
        background: "none",
        border: "none",
        borderTop: "1px solid var(--border-subtle)",
        cursor: "pointer",
        width: "100%",
        textAlign: "left",
        transition: "background 0.15s",
      }}
    >
      <span
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 11,
          color: "var(--detail)",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        0{index}
      </span>
      <div>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 20,
            fontWeight: 500,
            color: hovered ? "var(--text-bright)" : "var(--text-soft)",
            letterSpacing: "-0.02em",
            marginBottom: 4,
            transition: "color 0.15s",
          }}
        >
          {project.title}
        </p>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            color: "var(--secondary-muted)",
          }}
        >
          {project.category} · {project.year}
        </p>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end", alignItems: "center" }}>
        {project.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 11,
              color: "var(--secondary-muted)",
              padding: "4px 10px",
              border: "1px solid var(--border-soft)",
              borderRadius: 2,
            }}
          >
            {tag}
          </span>
        ))}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke={hovered ? "var(--text)" : "var(--detail)"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ marginLeft: 8, transform: hovered ? "translate(2px,-2px)" : "none", transition: "all 0.15s" }}
        >
          <line x1="7" y1="17" x2="17" y2="7"/>
          <polyline points="7 7 17 7 17 17"/>
        </svg>
      </div>
    </Button>
  );
}

function SocialIconLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 36,
        height: 36,
        border: "1px solid var(--border)",
        borderRadius: 4,
        color: hovered ? "var(--text)" : "var(--secondary-muted)",
        borderColor: hovered ? "var(--muted)" : "var(--border)",
        transition: "color 0.15s, border-color 0.15s",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {icon}
    </a>
  );
}
