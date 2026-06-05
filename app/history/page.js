"use client";

import { useEffect, useState } from "react";

export default function HistoryPage() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch("/api/history")
      .then(res => res.json())
      .then(data => setHistory(data));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>My Analysis History 📊</h1>

      {history.length === 0 && <p>No history found.</p>}

      {history.map((item, index) => (
        <div key={index} style={{
          marginTop: "20px",
          padding: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px"
        }}>
          <h3>Score: {item.score}%</h3>
          <p><strong>Missing Skills:</strong> {item.missingSkills.join(", ")}</p>
          <p><strong>Date:</strong> {new Date(item.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}