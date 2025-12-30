"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MovieTimer from "./MovieTimer";
import { isMoviePlaying, getMovieStatus } from "../../../lib/movieUtils";
import { downloadSeatingPlanPDF } from "../../../lib/seatingPlanPdf";
import PriorityQueue from "../../../lib/PriorityQueueImplementation";

interface Movie {
  id: string;
  name: string;
  startTime: string;
  duration: number;
}

export default function CenterManager({
  onSelect,
  onMovieSelect,
  queue,
}: {
  onSelect: (id: string) => void;
  onMovieSelect?: (movie: Movie) => void;
  queue: PriorityQueue;
}) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const router = useRouter();

  useEffect(() => {
    loadMovies();
  }, []);

  // Update current time every second to trigger re-renders for movie status changes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const loadMovies = () => {
    const storedMovies = JSON.parse(localStorage.getItem("movies") || "[]");
    setMovies(storedMovies);
  };

  const handleSelectMovie = (movie: Movie) => {
    onSelect(movie.id);
    if (onMovieSelect) {
      onMovieSelect(movie);
    }
  };

  const handleDownloadSeatingPlan = (movie: Movie, e: React.MouseEvent) => {
    e.stopPropagation();
    // Get tickets for this specific movie from the queue
    const movieTickets = queue.getTicketsByCenter(movie.id);
    downloadSeatingPlanPDF(movie.name, movie.startTime, movieTickets);
  };

  const handleDeleteMovie = (
    movieId: string,
    movieName: string,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete "${movieName}"?`)) {
      const updatedMovies = movies.filter((m) => m.id !== movieId);
      localStorage.setItem("movies", JSON.stringify(updatedMovies));
      setMovies(updatedMovies);
    }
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
                  onClick={() => handleSelectMovie(movie)}
                  style={{
                    flex: 1,
                    padding: "0.5rem",
                    fontSize: "0.9rem",
                  }}
                >
                  Select Movie
                </button>
                {isMoviePlaying(movie.startTime, movie.duration) && (
                  <button
                    onClick={(e) => handleDownloadSeatingPlan(movie, e)}
                    style={{
                      padding: "0.5rem 1rem",
                      fontSize: "0.9rem",
                      background: "var(--primary)",
                      color: "white",
                      border: "none",
                    }}
                    title="Download Seating Plan PDF"
                  >
                    📄 PDF
                  </button>
                )}
                {getMovieStatus(movie.startTime, movie.duration) ===
                  "ended" && (
                  <button
                    onClick={(e) => handleDeleteMovie(movie.id, movie.name, e)}
                    style={{
                      padding: "0.5rem 1rem",
                      fontSize: "0.9rem",
                      background: "#dc3545",
                      color: "white",
                      border: "none",
                    }}
                    title="Delete Movie"
                  >
                    🗑️ Delete
                  </button>
                )}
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
