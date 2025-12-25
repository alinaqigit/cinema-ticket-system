"use client";
import Link from "next/link";
import { useAuth } from "../providers/AuthProvider";
import { useRouter } from "next/navigation";

export default function NavBar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <header
      style={{
        background: "var(--card-bg)",
        borderBottom: "1px solid var(--border)",
        boxShadow: "var(--shadow)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <nav
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "1rem 1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            fontSize: "1.25rem",
            fontWeight: "700",
            color: "var(--primary)",
            whiteSpace: "nowrap",
          }}
        >
          🎬 Cinema Ticket System
        </div>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            marginLeft: "auto",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/"
            style={{
              textDecoration: "none",
              color: "var(--foreground)",
              fontWeight: 500,
              transition: "color 0.2s",
            }}
          >
            Home
          </Link>
          {!user && (
            <Link
              href="/login"
              style={{
                textDecoration: "none",
                color: "var(--foreground)",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
            >
              Login
            </Link>
          )}
          {user && (
            <>
              <Link
                href="/admin"
                style={{
                  textDecoration: "none",
                  color: "var(--foreground)",
                  fontWeight: 500,
                  transition: "color 0.2s",
                }}
              >
                Admin
              </Link>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    color: "#6b7280",
                    fontSize: "0.9rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  👤 {user.email}
                </span>
                <button
                  onClick={handleLogout}
                  style={{
                    padding: "0.5rem 1rem",
                    fontSize: "0.9rem",
                    background: "transparent",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                    borderRadius: "0.375rem",
                  }}
                >
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
