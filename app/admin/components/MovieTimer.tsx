"use client";
import React, { useState, useEffect } from "react";

interface MovieTimerProps {
  startTime: string;
  duration: number;
}

export default function MovieTimer({ startTime, duration }: MovieTimerProps) {
  const [status, setStatus] = useState("");
  const [timeRemaining, setTimeRemaining] = useState("");

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const start = new Date(startTime).getTime();
      const end = start + duration * 60 * 1000;

      if (now < start) {
        // Movie hasn't started
        const diff = start - now;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setStatus("🕐 Starts in");
        setTimeRemaining(`${hours}h ${minutes}m`);
      } else if (now >= start && now < end) {
        // Movie is playing
        const diff = end - now;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setStatus("▶️ Playing - Ends in");
        setTimeRemaining(`${hours}h ${minutes}m ${seconds}s`);
      } else {
        // Movie has ended
        setStatus("✅ Ended");
        setTimeRemaining("");
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [startTime, duration]);

  return (
    <div
      style={{
        fontSize: "0.85rem",
        color: "#6b7280",
        marginTop: "0.5rem",
      }}
    >
      <div style={{ fontWeight: "500" }}>{status}</div>
      {timeRemaining && <div>{timeRemaining}</div>}
    </div>
  );
}
