"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function EditMoviePage() {
  const [movieName, setMovieName] = useState("");
  const [startTime, setStartTime] = useState("");
  const [duration, setDuration] = useState("");
  const [movieId, setMovieId] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      const movies = JSON.parse(localStorage.getItem("movies") || "[]");
      const movie = movies.find((m: any) => m.id === id);
      if (movie) {
        setMovieId(id);
        setMovieName(movie.name);
        setStartTime(movie.startTime);
        setDuration(movie.duration.toString());
      }
    }
  }, [searchParams]);

  const handleUpdateMovie = () => {
    if (!movieName.trim() || !startTime || !duration) {
      alert("Please fill in all fields");
      return;
    }

    const movies = JSON.parse(localStorage.getItem("movies") || "[]");
    const updatedMovies = movies.map((m: any) =>
      m.id === movieId
        ? {
            ...m,
            name: movieName,
            startTime,
            duration: parseInt(duration),
          }
        : m
    );
    localStorage.setItem("movies", JSON.stringify(updatedMovies));

    alert(`Movie "${movieName}" updated successfully!`);
    router.push("/admin");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <div style={{ marginBottom: "2rem" }}>
        <Link
          href="/admin"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "var(--primary)",
            textDecoration: "none",
            marginBottom: "1rem",
            fontSize: "0.95rem",
            fontWeight: "500",
          }}
        >
          ← Back to Dashboard
        </Link>
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: "800",
            marginBottom: "0.5rem",
          }}
        >
          Edit Movie
        </h1>
        <p style={{ color: "#6b7280", fontSize: "1rem" }}>
          Update movie details and timing
        </p>
      </div>

      <div className="card">
        <div style={{ marginBottom: "1.5rem" }}>
          <label
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "500",
              fontSize: "0.95rem",
            }}
          >
            Movie Name
          </label>
          <input
            value={movieName}
            onChange={(e) => setMovieName(e.target.value)}
            placeholder="e.g., Avatar: The Way of Water"
            style={{ width: "100%" }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "500",
              fontSize: "0.95rem",
            }}
          >
            Start Time
          </label>
          <input
            type="datetime-local"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            style={{ width: "100%" }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "500",
              fontSize: "0.95rem",
            }}
          >
            Duration (minutes)
          </label>
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="e.g., 180"
            min="1"
            style={{ width: "100%" }}
          />
        </div>

        <div style={{ display: "flex", gap: "1rem" }}>
          <button
            onClick={handleUpdateMovie}
            style={{ flex: 1, padding: "1rem", fontSize: "1rem" }}
          >
            Update Movie
          </button>
          <Link href="/admin" style={{ flex: 1, textDecoration: "none" }}>
            <button
              style={{
                width: "100%",
                padding: "1rem",
                fontSize: "1rem",
                background: "transparent",
                border: "1px solid var(--border)",
                color: "var(--foreground)",
              }}
            >
              Cancel
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
