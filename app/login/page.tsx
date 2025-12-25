"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../providers/AuthProvider";

export default function LoginPage() {
  const { users, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (ev?: React.FormEvent) => {
    ev?.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const ok = await login(email.trim(), password);
      if (ok) {
        router.push("/admin");
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      setError("An error occurred during login");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "480px", margin: "3rem auto" }}>
      <div className="card">
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>🎬</div>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              marginBottom: "0.5rem",
            }}
          >
            Welcome Back
          </h1>
          <p style={{ color: "#6b7280" }}>
            Sign in to access the admin dashboard
          </p>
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
            Quick Select User
          </label>
          <select onChange={(e) => setEmail(e.target.value)} value={email}>
            <option value="">-- Choose a user --</option>
            {users.map((u) => (
              <option key={u.email} value={u.email}>
                {u.email} {u.role ? `(${u.role})` : ""}
              </option>
            ))}
          </select>
        </div>

        <div
          style={{
            textAlign: "center",
            margin: "1.5rem 0",
            color: "#6b7280",
            fontSize: "0.9rem",
            fontWeight: "500",
          }}
        >
          OR
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "1.25rem" }}>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
                fontSize: "0.95rem",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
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
              Password
            </label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
            />
          </div>
          {error ? (
            <div
              style={{
                padding: "0.75rem",
                background: "rgba(239, 68, 68, 0.1)",
                color: "#dc2626",
                borderRadius: "0.5rem",
                marginBottom: "1rem",
                fontSize: "0.9rem",
              }}
            >
              ⚠️ {error}
            </div>
          ) : null}
          <button
            type="submit"
            style={{ width: "100%", padding: "1rem" }}
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            background: "rgba(99, 102, 241, 0.05)",
            borderRadius: "0.5rem",
            fontSize: "0.875rem",
            color: "#6b7280",
          }}
        >
          <div style={{ marginBottom: "0.5rem", fontWeight: "500" }}>
            💡 Default Credentials:
          </div>
          <code
            style={{
              background: "var(--card-bg)",
              padding: "0.25rem 0.5rem",
              borderRadius: "0.25rem",
              fontSize: "0.85rem",
            }}
          >
            admin@example.com
          </code>{" "}
          /{" "}
          <code
            style={{
              background: "var(--card-bg)",
              padding: "0.25rem 0.5rem",
              borderRadius: "0.25rem",
              fontSize: "0.85rem",
            }}
          >
            admin
          </code>
        </div>
      </div>
    </div>
  );
}
