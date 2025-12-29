"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 1rem" }}>
      <div
        style={{
          textAlign: "center",
          marginBottom: "3rem",
          paddingTop: "2rem",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "800",
            marginBottom: "1rem",
            background:
              "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Cinema Ticket System
        </h1>
        <p
          style={{
            fontSize: "1.25rem",
            color: "#6b7280",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          Manage movie tickets with priority-based queueing and streamlined
          workflows
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
          marginBottom: "3rem",
        }}
      >
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🔐</div>
          <h3
            style={{
              fontSize: "1.25rem",
              fontWeight: "600",
              marginBottom: "0.5rem",
            }}
          >
            Secure Auth
          </h3>
          <p style={{ color: "#6b7280", fontSize: "0.95rem" }}>
            CSV-based user authentication system
          </p>
        </div>
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>📊</div>
          <h3
            style={{
              fontSize: "1.25rem",
              fontWeight: "600",
              marginBottom: "0.5rem",
            }}
          >
            Admin Panel
          </h3>
          <p style={{ color: "#6b7280", fontSize: "0.95rem" }}>
            Comprehensive dashboard for management
          </p>
        </div>
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🎟️</div>
          <h3
            style={{
              fontSize: "1.25rem",
              fontWeight: "600",
              marginBottom: "0.5rem",
            }}
          >
            Priority Queue
          </h3>
          <p style={{ color: "#6b7280", fontSize: "0.95rem" }}>
            Smart ticket prioritization system
          </p>
        </div>
      </div>

      <div
        style={{ textAlign: "center", marginTop: "2rem", marginBottom: "3rem" }}
      >
        <Link href="/login" style={{ textDecoration: "none" }}>
          <button
            style={{
              padding: "1rem 2.5rem",
              fontSize: "1.125rem",
              fontWeight: "600",
              background:
                "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
              color: "white",
              border: "none",
              borderRadius: "0.5rem",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 4px 6px rgba(99, 102, 241, 0.25)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 6px 12px rgba(99, 102, 241, 0.35)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 6px rgba(99, 102, 241, 0.25)";
            }}
          >
            Get Started
          </button>
        </Link>
      </div>
    </div>
  );
}
