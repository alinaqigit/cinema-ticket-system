"use client";
import React, { useMemo, useState } from "react";
import { useAuth } from "../providers/AuthProvider";
import CenterManager from "./components/CenterManager";
import TicketRegister from "./components/TicketRegister";
import PriorityStack, { Ticket } from "../../lib/priorityStack";

export default function AdminPage() {
  const { user } = useAuth();
  const [selectedCenter, setSelectedCenter] = useState<string | null>(null);

  const stack = useMemo(() => new PriorityStack(), []);

  if (!user || user.role !== "admin") {
    return (
      <div
        style={{ maxWidth: "600px", margin: "3rem auto", textAlign: "center" }}
      >
        <div className="card">
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🚫</div>
          <h2
            style={{
              fontSize: "1.75rem",
              fontWeight: "700",
              marginBottom: "0.5rem",
            }}
          >
            Access Denied
          </h2>
          <p style={{ color: "#6b7280", marginBottom: "1.5rem" }}>
            You must be logged in as an admin to view this page.
          </p>
          <a
            href="/login"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              background: "var(--primary)",
              color: "white",
              textDecoration: "none",
              borderRadius: "0.5rem",
              fontWeight: "500",
            }}
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "800",
            marginBottom: "0.5rem",
          }}
        >
          Admin Dashboard
        </h1>
        <p style={{ color: "#6b7280", fontSize: "1.1rem" }}>
          Manage movie tickets and create tickets with priority classes
        </p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
          gap: "2rem",
        }}
      >
        <div style={{ minWidth: 0 }}>
          <CenterManager onSelect={(id) => setSelectedCenter(id)} />
        </div>

        <div style={{ minWidth: 0 }}>
          <TicketRegister
            stack={stack}
            centerId={selectedCenter || undefined}
            selectedCenterName={selectedCenter}
          />
        </div>
      </div>
    </div>
  );
}
