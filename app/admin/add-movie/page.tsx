"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AddMoviePage() {
  const [movieName, setMovieName] = useState("");
  const [startTime, setStartTime] = useState("");
  const [duration, setDuration] = useState("");
  const router = useRouter();

  const handleAddMovie = () => {
    if (!movieName.trim() || !startTime || !duration) {
      alert("Please fill in all fields");
      return;
    }

    // Here you would typically save to a database or state management
    const movieData = {
      name: movieName,
      startTime,
      duration: parseInt(duration),
    };

    // Store in localStorage for now
    const existingMovies = JSON.parse(localStorage.getItem("movies") || "[]");
    existingMovies.push({ ...movieData, id: Date.now().toString() });
    localStorage.setItem("movies", JSON.stringify(existingMovies));

    alert(`Movie "${movieName}" added successfully!`);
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
          Add New Movie
        </h1>
        <p style={{ color: "#6b7280", fontSize: "1rem" }}>
          Add a new movie to the system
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
            onClick={handleAddMovie}
            style={{ flex: 1, padding: "1rem", fontSize: "1rem" }}
          >
            Add Movie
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
