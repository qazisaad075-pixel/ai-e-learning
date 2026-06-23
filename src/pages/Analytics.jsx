import { useEffect, useState } from "react";

export default function Analytics() {
  const [stats, setStats] = useState({
    courses: 0,
    quizzes: 0,
    content: 0
  });

  const get = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  };

  const loadStats = () => {
    const courses = get("courses").length;
    const quizzes = get("quizzes").length;
    const content = get("content").length;

    setStats({ courses, quizzes, content });
  };

  useEffect(() => {
    loadStats();

    // 🔥 LIVE SYNC
    const interval = setInterval(() => {
      loadStats();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const cards = [
    {
      title: "📚 Courses Created",
      value: stats.courses
    },
    {
      title: "📝 Quizzes Generated",
      value: stats.quizzes
    },
    {
      title: "🧠 AI Content Generated",
      value: stats.content
    },
    {
      title: "⚡ System Status",
      value: "Live"
    }
  ];

  return (
    <div>
      <h1>📊 Analytics Dashboard</h1>

      <p style={{ color: "#64748b" }}>
        Monitor real-time learning performance and AI activity.
      </p>

      {/* CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
            }}
          >
            <h3>{card.title}</h3>

            <h1 style={{ color: "#2563eb", marginTop: "10px" }}>
              {card.value}
            </h1>
          </div>
        ))}
      </div>

      {/* LIVE OVERVIEW */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "25px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
        }}
      >
        <h2>📈 Live Platform Overview</h2>

        <ul>
          <li>Active Courses: {stats.courses}</li>
          <li>Generated Quizzes: {stats.quizzes}</li>
          <li>AI Content Items: {stats.content}</li>
          <li>System Mode: Live AI SaaS</li>
        </ul>
      </div>

      {/* PERFORMANCE */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "25px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
        }}
      >
        <h2>🎯 Performance Summary</h2>

        <p>
          🚀 System is actively tracking AI-generated learning content.
        </p>

        <p>
          📊 Real-time analytics connected to user activity.
        </p>

        <p>
          ⚡ Platform performance: Stable & Live.
        </p>
      </div>
    </div>
  );
}