import { profile } from "../config/profile";
import Button from "./Button";
import { useState } from "react";

interface FooterProps {
  onScrollTop: () => void;
}

export default function Footer({ onScrollTop }: FooterProps) {
  const [form, setForm] = useState({ subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.email) return;
    const mail = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(form.message)}`;
    window.location.href = mail;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const iconColor = "var(--secondary)";
  const iconHover = "var(--text)";

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-soft)",
        backgroundColor: "var(--background)",
        padding: "80px 24px 48px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Contact headline */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            marginBottom: 80,
          }}
          className="footer-grid"
        >
          <div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                fontWeight: 500,
                color: "var(--muted)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              Contato
            </p>
            <h2
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "clamp(36px, 5vw, 64px)",
                fontWeight: 600,
                color: "var(--text)",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                marginBottom: 20,
              }}
            >
              Vamos
              <br />
              conversar.
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                color: "var(--secondary)",
                lineHeight: 1.7,
                maxWidth: 320,
              }}
            >
              Aberto a oportunidades, projetos colaborativos e conversas sobre
              desenvolvimento e design.
            </p>

            {/* Social links */}
            <div style={{ display: "flex", gap: 16, marginTop: 40 }}>
              <SocialLink
                href={profile.linkedin}
                label="LinkedIn"
                base={iconColor}
                hover={iconHover}
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                }
              />
              <SocialLink
                href={profile.github}
                label="GitHub"
                base={iconColor}
                hover={iconHover}
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                }
              />
              <SocialLink
                href={profile.email ? `mailto:${profile.email}` : ""}
                label="E-mail"
                base={iconColor}
                hover={iconHover}
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                }
              />
            </div>
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label htmlFor="contact-subject"
                style={{
                  display: "block",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 11,
                  color: "var(--secondary-muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                Assunto
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                placeholder="Ex: Oportunidade de estágio"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                style={{
                  width: "100%",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 4,
                  padding: "14px 16px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  color: "var(--text)",
                  outline: "none",
                  transition: "border-color 0.15s",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "var(--muted)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
              />
            </div>
            <div>
              <label htmlFor="contact-message"
                style={{
                  display: "block",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 11,
                  color: "var(--secondary-muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                Mensagem
              </label>
              <textarea id="contact-message"
                required
                rows={5}
                placeholder="Escreva sua mensagem..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{
                  width: "100%",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 4,
                  padding: "14px 16px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  color: "var(--text)",
                  outline: "none",
                  resize: "vertical",
                  transition: "border-color 0.15s",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "var(--muted)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
              />
            </div>
            <Button
              type="submit"
              disabled={!profile.email}
              style={{
                background: sent ? "var(--detail)" : "var(--text-bright)",
                color: sent ? "var(--text)" : "var(--background)",
                border: "none",
                borderRadius: 4,
                padding: "14px 24px",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                letterSpacing: "-0.01em",
                transition: "all 0.15s ease",
                alignSelf: "flex-start",
              }}
              onMouseEnter={(e) => {
                if (!sent) (e.currentTarget as HTMLButtonElement).style.background = "var(--text-hover)";
              }}
              onMouseLeave={(e) => {
                if (!sent) (e.currentTarget as HTMLButtonElement).style.background = "var(--text-bright)";
              }}
            >
              {sent ? "Cliente de e-mail aberto" : "Abrir e-mail"}
            </Button>
            {!profile.email && <p className="text-xs text-[var(--secondary-3)]">Contato ainda não configurado.</p>}
          </form>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid var(--border-subtle)",
            paddingTop: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              color: "var(--muted)",
            }}
          >
            © 2026 {profile.name}. Todos os direitos reservados.
          </p>
          <Button
            onClick={onScrollTop}
            style={{
              background: "none",
              border: "1px solid var(--border)",
              borderRadius: 4,
              padding: "8px 16px",
              fontFamily: "'Inter', sans-serif",
              fontSize: 12,
              color: "var(--secondary-muted)",
              cursor: "pointer",
              transition: "color 0.15s, border-color 0.15s",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--muted)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--secondary-muted)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15"/>
            </svg>
            Voltar ao topo
          </Button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  icon,
  base,
  hover,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  base: string;
  hover: string;
}) {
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
        width: 40,
        height: 40,
        border: "1px solid var(--border)",
        borderRadius: 4,
        color: hovered ? hover : base,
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
