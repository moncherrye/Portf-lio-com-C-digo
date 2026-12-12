const techGroups = [
  { label: "Front-end", items: ["HTML5", "CSS", "JavaScript"] },
  { label: "Back-end", items: ["Python", "Java", "C++"] },
  { label: "Ferramentas", items: ["Git", "GitHub"] },
];

const softSkills = [
  "Pensamento estruturado",
  "Escuta ativa",
  "Curiosidade genuína",
  "Adaptação rápida",
  "Comprometimento",
  "Organização pessoal",
  "Clareza na comunicação",
  "Autonomia com responsabilidade",
];

const timeline = [
  {
    year: "2025",
    title: "Primeiros passos",
    description: "Primeiros contatos com a lógica de programação e design.",
  },
  {
    year: "2026",
    title: "Faculdade e TechX",
    description: "Ingressei no curso de Análise e Desenvolvimento de Sistemas no CEUMA, estudando mais à fundo ao lado do TechX.",
  },
  {
    year: "Futuro",
    title: "Em construção",
    description: "Continuar desenvolvendo projetos reais, buscar oportunidades de trabalho e aprofundar o meu conhecimento atual.",
  },
];

const certificates: { name: string; institution: string; year?: string; url: string }[] = [
  { name: "Python Basics", institution: "Coursera", url: "https://coursera.org/share/6f343767aa0e0ba2668a64a51e918818" },
  { name: "Javascript Basics", institution: "Coursera", url: "https://coursera.org/share/2ed00d5c1d18286a73dbdccf3f80c359" },
  { name: "UX / UI: Fundamentos para o design de interface", institution: "Coursera", url: "https://coursera.org/share/44fb0b6ec04802e24f8be7d8778353ef" },
  { name: "Computer Vision: YOLO Custom Object Detection with Colab GPU", institution: "Coursera", year: "2026", url: "https://coursera.org/share/a2c0b0b7736124fe38d2441b7b010c36" },
  { name: "ChatGPT & Zapier: Agentic AI for Everyone", institution: "Coursera", year: "2026", url: "https://coursera.org/share/78ee86fc58a65f0fe34b7e0be6cec326" },
  { name: "Building AI Agents – Fundamentals to Advanced", institution: "Coursera", year: "2026", url: "https://coursera.org/share/d6615e810561f92f44057ffb04e5cc67" },
  { name: "Supervised Machine Learning: Regression and Classification", institution: "Coursera", year: "2026", url: "https://coursera.org/share/916949aa8e03746cd18d319688071289" },
  { name: "Computer Vision in Microsoft Azure", institution: "Coursera", year: "2026", url: "https://coursera.org/share/5cac9d54d3084d38708eb094aba89b95" },
  { name: "Build Intelligent Agents Using DeepSeek & N8N", institution: "Coursera", year: "2026", url: "https://coursera.org/share/18fb721557e4b52405edb220b083890e" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Intro */}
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
            marginBottom: 48,
          }}
        >
          Sobre mim
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
          }}
          className="about-grid"
        >
          <div>
            <h2
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "clamp(32px, 4vw, 56px)",
                fontWeight: 600,
                color: "var(--text)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                marginBottom: 32,
              }}
            >
              Desenvolvedor em
              <br />
              <span style={{ color: "var(--secondary-muted)" }}>formação contínua.</span>
            </h2>
          </div>
          <div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                color: "var(--secondary-3)",
                lineHeight: 1.8,
              }}
            >
              Estou em formação em Análise e Desenvolvimento de Sistemas, com
              atuação em front-end e back-end. Prefiro entender a lógica de um
              problema antes de partir para a solução, e costumo revisar o
              próprio trabalho em ciclos curtos até ele fazer sentido de ponta
              a ponta. Tenho facilidade em trabalhar em equipe e em me adaptar
              a mudanças de escopo ao longo de um projeto, mantendo a
              organização mesmo quando as prioridades mudam.
            </p>
          </div>
        </div>
      </section>

      {/* Technical skills */}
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
          Habilidades técnicas
        </p>
        <div style={{ display: "flex", gap: 64, flexWrap: "wrap" }}>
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
                      color: "var(--secondary-4)",
                      padding: "6px 12px",
                      border: "1px solid var(--border)",
                      borderRadius: 3,
                      backgroundColor: "var(--surface)",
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

      {/* Soft skills */}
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
          Habilidades pessoais
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {softSkills.map((skill) => (
            <span
              key={skill}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                color: "var(--secondary-4)",
                padding: "10px 18px",
                border: "1px solid var(--border-soft)",
                borderRadius: 3,
                backgroundColor: "var(--surface-alt)",
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Timeline */}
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
            marginBottom: 48,
          }}
        >
          Formação
        </p>
        <div style={{ position: "relative" }}>
          {/* vertical line */}
          <div
            style={{
              position: "absolute",
              left: 72,
              top: 0,
              bottom: 0,
              width: 1,
              backgroundColor: "var(--border-soft)",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {timeline.map((item, i) => (
              <div
                key={item.year}
                style={{
                  display: "grid",
                  gridTemplateColumns: "72px 1fr",
                  gap: 40,
                  paddingBottom: i < timeline.length - 1 ? 48 : 0,
                  position: "relative",
                }}
              >
                <div style={{ paddingTop: 2 }}>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      color: item.year === "Futuro" ? "var(--detail)" : "var(--secondary-muted)",
                      display: "block",
                    }}
                  >
                    {item.year}
                  </span>
                </div>
                <div style={{ paddingLeft: 32, position: "relative" }}>
                  {/* dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: -32 - 4,
                      top: 6,
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      backgroundColor: item.year === "Futuro" ? "var(--border-strong)" : "var(--detail)",
                      border: item.year === "Futuro" ? "1px solid var(--border-strong)" : "1px solid var(--secondary-muted)",
                      zIndex: 1,
                    }}
                  />
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 17,
                      fontWeight: 500,
                      color: item.year === "Futuro" ? "var(--detail-strong)" : "var(--text-soft)",
                      letterSpacing: "-0.02em",
                      marginBottom: 8,
                    }}
                  >
                    {item.title}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      color: item.year === "Futuro" ? "var(--detail)" : "var(--secondary)",
                      lineHeight: 1.7,
                      maxWidth: 520,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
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
          Certificados
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: 1,
            border: "1px solid var(--border-subtle)",
            backgroundColor: "var(--border-subtle)",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          {certificates.map((cert) => (
            <a
              key={cert.name}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver certificado: ${cert.name} (abre em nova aba)`}
              className="certificate-link"
              style={{
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                textDecoration: "none",
                minWidth: 0,
              }}
            >
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 500,
                  color: "var(--text-soft)",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.4,
                }}
              >
                {cert.name}
              </p>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 11,
                  color: "var(--muted)",
                }}
              >
                {cert.institution}{cert.year ? ` · ${cert.year}` : ""}
              </span>
              <span className="certificate-action" style={{
                marginTop: "auto",
                paddingTop: 6,
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                color: "var(--secondary-3)",
              }}>
                Ver certificado
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </section>

      <style>{`
        .certificate-link {
          background-color: var(--background);
          transition: background-color 0.2s ease;
        }
        .certificate-link:hover, .certificate-link:focus-visible {
          background-color: var(--hover-surface);
        }
        .certificate-link:focus-visible {
          outline: 2px solid var(--text);
          outline-offset: -3px;
        }
        .certificate-link:hover .certificate-action,
        .certificate-link:focus-visible .certificate-action {
          text-decoration: underline;
        }
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </div>
  );
}
