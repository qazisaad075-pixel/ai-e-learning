import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    courses: 0,
    quizzes: 0,
    content: 0
  });

  const getData = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  };

  useEffect(() => {
    const load = () => {
      setStats({
        courses: getData("courses").length,
        quizzes: getData("quizzes").length,
        content: getData("content").length
      });
    };

    load();

    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);

  const Card = ({ title, value, color }) => (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "16px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        flex: 1,
        minWidth: "220px",
        borderLeft: `6px solid ${color}`
      }}
    >
      <h3 style={{ margin: 0, color: "#64748b" }}>{title}</h3>
      <h1 style={{ marginTop: "10px", fontSize: "32px" }}>{value}</h1>
    </div>
  );

  return (
    <div>
      <h1 style={{ marginBottom: "5px" }}>🏠 Dashboard</h1>
      <p style={{ color: "#64748b", marginBottom: "20px" }}>
        AI Learning System Overview
      </p>

      {/* TOP CARDS */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap"
        }}
      >
        <Card title="📚 Courses" value={stats.courses} color="#2563eb" />
        <Card title="📝 Quizzes" value={stats.quizzes} color="#16a34a" />
        <Card title="📄 Content" value={stats.content} color="#f59e0b" />
      </div>

      {/* MIDDLE SECTION */}
      <div
        style={{
          marginTop: "30px",
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px"
        }}
      >
        {/* ACTIVITY BOX */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "16px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.06)"
          }}
        >
          <h3>📊 Activity Overview</h3>
          <p style={{ color: "#64748b" }}>
            Your AI system is actively generating learning content.
          </p>

          <div style={{ marginTop: "15px" }}>
            <div>🚀 System Status: <b style={{ color: "green" }}>Active</b></div>
            <div>⚡ Performance: <b>Fast</b></div>
            <div>📡 Sync: <b>Live</b></div>
          </div>
        </div>

        {/* QUICK BOX */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "16px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.06)"
          }}
        >
          <h3>⚡ Quick Stats</h3>

          <div style={{ marginTop: "10px" }}>
            <p>🔥 Active Courses: {stats.courses}</p>
            <p>🧠 Generated Quizzes: {stats.quizzes}</p>
            <p>📘 AI Content: {stats.content}</p>
          </div>
        </div>
      </div>
    </div>
  );
}