"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MovieTimer from "./MovieTimer";

interface Movie {
  id: string;
  name: string;
  startTime: string;
  duration: number;
}

export default function CenterManager({
  onSelect,
}: {
  onSelect: (id: string) => void;
}) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const router = useRouter();

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = () => {
    const storedMovies = JSON.parse(localStorage.getItem("movies") || "[]");
    setMovies(storedMovies);
  };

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
        {movies.length === 0 ? (
          <div
            style={{
              padding: "2rem",
              textAlign: "center",
              color: "#6b7280",
              fontSize: "0.95rem",
            }}
          >
            No movies yet. Add your first movie!
          </div>
        ) : (
          movies.map((movie) => (
            <div
              key={movie.id}
              style={{
                padding: "1rem",
                marginBottom: "0.75rem",
                background: "rgba(99, 102, 241, 0.05)",
                border: "1px solid var(--border)",
                borderRadius: "0.5rem",
                transition: "all 0.2s",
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
                <strong style={{ fontSize: "1.05rem" }}>{movie.name}</strong>
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "#6b7280",
                  marginBottom: "0.5rem",
                }}
              >
                🕐 {new Date(movie.startTime).toLocaleString()} •{" "}
                {movie.duration} min
              </div>
              <MovieTimer
                startTime={movie.startTime}
                duration={movie.duration}
              />
              <div
                style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}
              >
                <button
                  onClick={() => onSelect(movie.id)}
                  style={{
                    flex: 1,
                    padding: "0.5rem",
                    fontSize: "0.9rem",
                  }}
                >
                  Select Movie
                </button>
                <button
                  onClick={() =>
                    router.push(`/admin/edit-movie?id=${movie.id}`)
                  }
                  style={{
                    padding: "0.5rem 1rem",
                    fontSize: "0.9rem",
                    background: "transparent",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                  }}
                >
                  ✏️ Edit
                </button>
              </div>
            </div>
          ))
        )}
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
