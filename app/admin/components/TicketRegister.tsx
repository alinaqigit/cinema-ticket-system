"use client";
import React, { useState } from "react";
import PriorityQueue, {
  Ticket,
  TicketClass,
} from "../../../lib/PriorityQueueImplementation";

interface Movie {
  id: string;
  name: string;
  startTime: string;
  duration: number;
}

type Props = {
  queue: PriorityQueue;
  centerId?: string;
  selectedCenterName?: string | null;
  selectedMovie?: Movie | null;
};

export default function TicketRegister({
  queue,
  centerId,
  selectedCenterName,
  selectedMovie,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ticketClass, setTicketClass] = useState<TicketClass>("Silver");
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const TOTAL_SEATS = 160;

  // Check if movie has started
  const movieHasStarted = selectedMovie
    ? new Date().getTime() >= new Date(selectedMovie.startTime).getTime()
    : false;

  const createTicket = () => {
    if (!title.trim()) return;
    if (movieHasStarted) {
      alert("Cannot create tickets - the movie has already started!");
      return;
    }
    if (queue.size() >= TOTAL_SEATS) {
      alert(`Cannot add more tickets! Cinema is full (${TOTAL_SEATS} seats).`);
      return;
    }
    const ticket: Ticket = {
      id: `tk-${Date.now()}`,
      title: title.trim(),
      description: description.trim() || undefined,
      ticketClass,
      createdAt: new Date().toISOString(),
      centerId,
    };
    queue.push(ticket);
    setTickets(queue.toArray());
    setTitle("");
    setDescription("");
    setTicketClass("Silver");
  };

  const mockTicketBuying = () => {
    if (!centerId) {
      alert("Please select a movie first!");
      return;
    }
    if (movieHasStarted) {
      alert("Cannot create tickets - the movie has already started!");
      return;
    }

    const availableSeats = TOTAL_SEATS - queue.size();
    if (availableSeats < 20) {
      alert(`Cannot add 20 tickets! Only ${availableSeats} seats available.`);
      return;
    }

    const firstNames = [
      "Ahmed",
      "Fatima",
      "Muhammad",
      "Ayesha",
      "Ali",
      "Zainab",
      "Hassan",
      "Maryam",
      "Usman",
      "Khadija",
      "Omar",
      "Amina",
      "Ibrahim",
      "Hafsa",
      "Bilal",
      "Ruqayyah",
      "Tariq",
      "Sumaya",
      "Hamza",
      "Zahra",
    ];
    const lastNames = [
      "Khan",
      "Ahmed",
      "Ali",
      "Hassan",
      "Hussain",
      "Shah",
      "Malik",
      "Raza",
      "Iqbal",
      "Siddiqui",
      "Mirza",
      "Qureshi",
      "Chaudhry",
      "Butt",
      "Sheikh",
      "Akhtar",
      "Aziz",
      "Mahmood",
      "Javed",
      "Rashid",
    ];
    const ticketClasses: TicketClass[] = [
      "Diamond",
      "Platinum",
      "Gold",
      "Silver",
      "Bronze",
    ];

    for (let i = 0; i < 20; i++) {
      const firstName =
        firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const randomClass =
        ticketClasses[Math.floor(Math.random() * ticketClasses.length)];

      const ticket: Ticket = {
        id: `tk-mock-${Date.now()}-${i}`,
        title: `${firstName} ${lastName}`,
        ticketClass: randomClass,
        createdAt: new Date().toISOString(),
        centerId,
      };

      queue.push(ticket);
      // Small delay to ensure unique timestamps
      if (i < 19) {
        const now = Date.now();
        while (Date.now() === now) {} // Wait for next millisecond
      }
    }

    setTickets(queue.toArray());
    alert("20 random tickets have been added!");
  };

  return (
    <div>
      <div className="card" style={{ marginBottom: "2rem" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: "700",
              marginBottom: "0.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span>🎟️</span> Register New Ticket
          </h3>
          {selectedCenterName ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.95rem",
                color: "#6b7280",
              }}
            >
              <span>Selected Movie:</span>
              <span className="badge badge-primary">{selectedCenterName}</span>
            </div>
          ) : (
            <div
              style={{
                padding: "0.75rem",
                background: "rgba(251, 146, 60, 0.1)",
                color: "#f97316",
                borderRadius: "0.5rem",
                fontSize: "0.9rem",
              }}
            >
              ⚠️ Please select a movie first
            </div>
          )}
          {movieHasStarted && selectedCenterName && (
            <div
              style={{
                marginTop: "0.75rem",
                padding: "0.75rem",
                background: "rgba(220, 53, 69, 0.1)",
                color: "#dc3545",
                borderRadius: "0.5rem",
                fontSize: "0.9rem",
                fontWeight: "500",
              }}
            >
              🚫 Movie has started - Ticket sales are closed
            </div>
          )}
        </div>

        <div style={{ marginBottom: "1.25rem" }}>
          <label
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "500",
              fontSize: "0.95rem",
            }}
          >
            Ticket Holder Name
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., John Doe"
          />
        </div>

        <div style={{ marginBottom: "1.25rem" }}>
          <label
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "500",
              fontSize: "0.95rem",
            }}
          >
            Description (optional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Add additional details about the ticket..."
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
            Ticket Class
          </label>
          <select
            value={ticketClass}
            onChange={(e) => setTicketClass(e.target.value as TicketClass)}
            disabled={movieHasStarted || !selectedCenterName}
            style={{
              width: "100%",
              opacity: movieHasStarted || !selectedCenterName ? 0.5 : 1,
              cursor:
                movieHasStarted || !selectedCenterName
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            <option value="Diamond">💎 Diamond (Highest Priority)</option>
            <option value="Platinum">⭐ Platinum</option>
            <option value="Gold">🥇 Gold</option>
            <option value="Silver">🥈 Silver</option>
            <option value="Bronze">🥉 Bronze</option>
          </select>
        </div>

        <button
          onClick={createTicket}
          disabled={movieHasStarted || !selectedCenterName}
          style={{
            width: "100%",
            padding: "1rem",
            fontSize: "1rem",
            opacity: movieHasStarted || !selectedCenterName ? 0.5 : 1,
            cursor:
              movieHasStarted || !selectedCenterName
                ? "not-allowed"
                : "pointer",
          }}
        >
          ➕ Create Ticket
        </button>
      </div>

      <div className="card">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "1.5rem",
          }}
        >
          <h4
            style={{
              fontSize: "1.25rem",
              fontWeight: "700",
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span>📊</span> Priority Queue ({tickets.length} tickets)
          </h4>
          <button
            onClick={mockTicketBuying}
            disabled={movieHasStarted || !selectedCenterName}
            style={{
              padding: "0.5rem 0.75rem",
              fontSize: "0.85rem",
              background:
                movieHasStarted || !selectedCenterName
                  ? "#ccc"
                  : "var(--primary)",
              color: "white",
              border: "none",
              borderRadius: "0.5rem",
              cursor:
                movieHasStarted || !selectedCenterName
                  ? "not-allowed"
                  : "pointer",
              opacity: movieHasStarted || !selectedCenterName ? 0.5 : 1,
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
            }}
            title="Add 20 random tickets"
          >
            🎲 Mock Buy
          </button>
        </div>
        {tickets.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "3rem 1rem",
              color: "#9ca3af",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>📭</div>
            <div>No tickets in the queue yet</div>
          </div>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {tickets.map((t, i) => (
              <div
                key={t.id}
                style={{
                  padding: "1.25rem",
                  background:
                    i === 0
                      ? "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)"
                      : "rgba(0, 0, 0, 0.02)",
                  border:
                    i === 0
                      ? "2px solid var(--primary)"
                      : "1px solid var(--border)",
                  borderRadius: "0.75rem",
                  position: "relative",
                  transition: "all 0.2s",
                }}
              >
                {i === 0 && (
                  <div
                    style={{
                      position: "absolute",
                      top: "-10px",
                      right: "1rem",
                      background: "var(--primary)",
                      color: "white",
                      padding: "0.25rem 0.75rem",
                      borderRadius: "9999px",
                      fontSize: "0.75rem",
                      fontWeight: "600",
                    }}
                  >
                    🏆 Next in Queue
                  </div>
                )}
                <div
                  style={{
                    display: "flex",
                    alignItems: "start",
                    justifyContent: "space-between",
                    marginBottom: "0.75rem",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: "1.1rem",
                        fontWeight: "600",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {t.title}
                    </div>
                    {t.description && (
                      <div
                        style={{
                          fontSize: "0.9rem",
                          color: "#6b7280",
                          marginBottom: "0.5rem",
                        }}
                      >
                        {t.description}
                      </div>
                    )}
                  </div>
                  <div
                    className="badge"
                    style={{
                      fontSize: "0.9rem",
                      padding: "0.5rem 1rem",
                      background:
                        t.ticketClass === "Diamond"
                          ? "linear-gradient(135deg, #b9f2ff 0%, #6dd5ed 100%)"
                          : t.ticketClass === "Platinum"
                          ? "linear-gradient(135deg, #e0e0e0 0%, #c0c0c0 100%)"
                          : t.ticketClass === "Gold"
                          ? "linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)"
                          : t.ticketClass === "Silver"
                          ? "linear-gradient(135deg, #e8e8e8 0%, #c0c0c0 100%)"
                          : "linear-gradient(135deg, #cd7f32 0%, #d4a76a 100%)",
                      color:
                        t.ticketClass === "Diamond" || t.ticketClass === "Gold"
                          ? "#333"
                          : "#fff",
                      fontWeight: "600",
                    }}
                  >
                    {t.ticketClass === "Diamond" && "💎"}
                    {t.ticketClass === "Platinum" && "⭐"}
                    {t.ticketClass === "Gold" && "🥇"}
                    {t.ticketClass === "Silver" && "🥈"}
                    {t.ticketClass === "Bronze" && "🥉"} {t.ticketClass}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.75rem",
                    fontSize: "0.85rem",
                    color: "#6b7280",
                  }}
                >
                  <span>🆔 {t.id}</span>
                  <span>🕐 {new Date(t.createdAt).toLocaleString()}</span>
                  {t.centerId && <span>🏢 {t.centerId}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
