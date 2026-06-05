"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProgressCircle() {
  const [percent, setPercent] = useState(0);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/progress?userId=demoUser")
      .then((res) => res.json())
      .then((data) => {
        const questions = data.tutorQuestions || 0;

        // 🎯 Progress logic (you can change later)
        const progress = Math.min((questions / 10) * 100, 100);

        setPercent(Math.round(progress));
      })
      .catch(() => setPercent(0));
  }, []);

  return (
    <div
      onClick={() => router.push("/progress")}
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        width: "90px",
        height: "90px",
        borderRadius: "50%",
        background: "#0b0f2b",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        zIndex: 9999
      }}
    >
      <div
        style={{
          width: "70px",
          height: "70px",
          borderRadius: "50%",
          background: `conic-gradient(#00c6ff ${percent}%, #1e2a55 ${percent}%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            background: "#0b0f2b",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            fontSize: "16px"
          }}
        >
          {percent}%
        </div>
      </div>
    </div>
  );
}