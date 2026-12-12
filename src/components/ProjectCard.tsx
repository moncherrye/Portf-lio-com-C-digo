import { useState } from "react";
import type { Project } from "../data/projects";
import Card from "./Card";
import ImageSlot from "./ImageSlot";
export default function ProjectCard({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Card onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        width: "100%",
        background: hovered ? "var(--hover-surface)" : "var(--background)",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        transition: "background 0.2s ease",
        overflow: "hidden",
      }}
    >
      {/* Image */}
      <div
        style={{
          width: "100%",
          aspectRatio: "16/9",
          overflow: "hidden",
          backgroundColor: "var(--surface)",
          position: "relative",
        }}
      >
        <ImageSlot
          src={project.image}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            filter: hovered ? "brightness(0.96)" : "brightness(0.84)",
            transform: hovered ? "scale(1.03)" : "scale(1)",
            transition: "filter 0.4s ease, transform 0.4s ease",
          }}
        />
      </div>

      {/* Content */}
      <div style={{ padding: "24px 28px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 10,
                color: "var(--muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              {project.category}
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 17,
                fontWeight: 500,
                color: hovered ? "var(--text-bright)" : "var(--text-soft)",
                letterSpacing: "-0.02em",
                transition: "color 0.2s",
                lineHeight: 1.2,
              }}
            >
              {project.title}
            </p>
          </div>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={hovered ? "var(--secondary-3)" : "var(--border-strong)"}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              flexShrink: 0,
              marginTop: 2,
              transition: "stroke 0.2s, transform 0.2s",
              transform: hovered ? "translate(2px,-2px)" : "none",
            }}
          >
            <line x1="7" y1="17" x2="17" y2="7"/>
            <polyline points="7 7 17 7 17 17"/>
          </svg>
        </div>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            color: "var(--secondary-muted)",
            lineHeight: 1.65,
            marginBottom: 20,
          }}
        >
          {project.description}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 10,
                color: "var(--muted)",
                padding: "4px 8px",
                border: "1px solid var(--border-soft)",
                borderRadius: 2,
                letterSpacing: "0.04em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}
