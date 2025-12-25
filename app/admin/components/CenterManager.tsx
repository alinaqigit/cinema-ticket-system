"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function CenterManager({
  onSelect,
}: {
  onSelect: (id: string) => void;
}) {
  const [centers, setCenters] = useState<Array<{ id: string; name: string }>>([
    { id: "Avatar: The Way of Water", name: "Avatar: The Way of Water" },
    { id: "Oppenheimer", name: "Oppenheimer" },
  ]);

  return (
    <div className="card">
      <h3
        style={{
          fontSize: "1.5rem",
          fontWeight: "700",
          marginBottom: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span>🎬</span> Movies
      </h3>
      <div style={{ marginBottom: "1.5rem" }}>
        {centers.map((c) => (
          <div
            key={c.id}
            style={{
              padding: "1rem",
              marginBottom: "0.75rem",
              background: "rgba(99, 102, 241, 0.05)",
              border: "1px solid var(--border)",
              borderRadius: "0.5rem",
              transition: "all 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--primary)";
              e.currentTarget.style.background = "rgba(99, 102, 241, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.background = "rgba(99, 102, 241, 0.05)";
            }}
          >
            <div style={{ marginBottom: "0.5rem" }}>
              <strong style={{ fontSize: "1.05rem" }}>{c.name}</strong>
            </div>
            <button
              onClick={() => onSelect(c.id)}
              style={{ width: "100%", padding: "0.5rem", fontSize: "0.9rem" }}
            >
              Select Movie
            </button>
          </div>
        ))}
      </div>

      <div
        style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem" }}
      >
        <Link href="/admin/add-movie" style={{ textDecoration: "none" }}>
          <button style={{ width: "100%", padding: "1rem", fontSize: "1rem" }}>
            ➕ Add New Movie
          </button>
        </Link>
      </div>
    </div>
  );
}
