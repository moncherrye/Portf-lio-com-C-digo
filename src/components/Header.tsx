import { profile } from "../config/profile";
import { useTheme } from "../hooks/useTheme";
import Button from "./Button";
import { useState } from "react";

type Page = "home" | "about" | "projects";

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: { id: Page; label: string }[] = [
    { id: "home", label: "Início" },
    { id: "about", label: "Sobre mim" },
    { id: "projects", label: "Projetos" },
  ];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: "var(--header-bg)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border-soft)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo / Name */}
        <button
          onClick={() => handleNav("home")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 18,
            fontWeight: 600,
            color: "var(--text)",
            letterSpacing: "-0.03em",
          }}
        >
          {profile.shortName}
        </button>

        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: 2 }} className="hidden-mobile">
          {navItems.map((item) => (
            <button
              key={item.id}
              aria-current={currentPage === item.id ? "page" : undefined}
              onClick={() => handleNav(item.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px 16px",
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 400,
                color: currentPage === item.id ? "var(--text)" : "var(--secondary)",
                letterSpacing: "0.01em",
                borderRadius: 4,
                transition: "color 0.15s ease",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                if (currentPage !== item.id)
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--secondary-4)";
              }}
              onMouseLeave={(e) => {
                if (currentPage !== item.id)
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--secondary)";
              }}
            >
              {item.label}
              {currentPage === item.id && (
                <span
                  style={{
                    position: "absolute",
                    bottom: 4,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 16,
                    height: 1,
                    backgroundColor: "var(--text)",
                    display: "block",
                  }}
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button onClick={toggleTheme} aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"} title="Alternar tema" className="min-w-9 px-2">
            {theme === "dark" ? "☀" : "☾"}
          </Button>
        {/* Mobile hamburger */}
        <button
          className="show-mobile"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 8,
            display: "none",
            flexDirection: "column",
            gap: 5,
          }}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span
            style={{
              display: "block",
              width: 22,
              height: 1,
              backgroundColor: menuOpen ? "transparent" : "var(--text)",
              transition: "all 0.2s",
            }}
          />
          <span
            style={{
              display: "block",
              width: 22,
              height: 1,
              backgroundColor: "var(--text)",
              transition: "all 0.2s",
              transform: menuOpen ? "rotate(45deg) translateY(-3px)" : "none",
              marginTop: menuOpen ? 6 : 0,
            }}
          />
          <span
            style={{
              display: "block",
              width: 22,
              height: 1,
              backgroundColor: "var(--text)",
              transition: "all 0.2s",
              transform: menuOpen ? "rotate(-45deg) translateY(3px)" : "none",
              marginTop: menuOpen ? -8 : 0,
            }}
          />
        </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            borderTop: "1px solid var(--border-soft)",
            padding: "16px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              aria-current={currentPage === item.id ? "page" : undefined}
              onClick={() => handleNav(item.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "12px 0",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 20,
                fontWeight: currentPage === item.id ? 600 : 300,
                color: currentPage === item.id ? "var(--text)" : "var(--secondary)",
                textAlign: "left",
                borderBottom: "1px solid var(--border-subtle)",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
