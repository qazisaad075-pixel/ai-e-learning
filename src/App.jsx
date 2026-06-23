import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import AIStudio from "./pages/AIStudio";
import Courses from "./pages/Courses";
import ContentGenerator from "./pages/ContentGenerator";
import VideoScripts from "./pages/VideoScripts";
import QuizBuilder from "./pages/QuizBuilder";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

import {
  FiHome,
  FiCpu,
  FiBook,
  FiPenTool,
  FiVideo,
  FiHelpCircle,
  FiBarChart2,
  FiSettings
} from "react-icons/fi";

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [dark, setDark] = useState(false);

  const menu = [
    { key: "dashboard", label: "Dashboard", icon: <FiHome /> },
    { key: "ai", label: "AI Studio", icon: <FiCpu /> },
    { key: "courses", label: "Courses", icon: <FiBook /> },
    { key: "generator", label: "Content Generator", icon: <FiPenTool /> },
    { key: "video", label: "Video Scripts", icon: <FiVideo /> },
    { key: "quiz", label: "Quiz Builder", icon: <FiHelpCircle /> },
    { key: "analytics", label: "Analytics", icon: <FiBarChart2 /> },
    { key: "settings", label: "Settings", icon: <FiSettings /> }
  ];

  const renderPage = () => {
    switch (active) {
      case "dashboard":
        return <Dashboard />;
      case "ai":
        return <AIStudio />;
      case "courses":
        return <Courses />;
      case "generator":
        return <ContentGenerator />;
      case "video":
        return <VideoScripts />;
      case "quiz":
        return <QuizBuilder />;
      case "analytics":
        return <Analytics />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div style={styles.wrapper(dark)}>

      {/* TOP BAR */}
      <div style={styles.topbar}>
        <h3>🚀 AI E-Learning SaaS</h3>

        <div style={styles.topRight}>

          {/* DARK MODE BUTTON */}
          <button
            onClick={() => setDark(!dark)}
            style={styles.darkBtn}
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>

          <input placeholder="Search..." style={styles.search} />
          <div style={styles.avatar}>A</div>
        </div>
      </div>

      <div style={styles.body}>

        {/* SIDEBAR */}
        <div style={styles.sidebar}>
          <h2 style={styles.logo}>AI SaaS</h2>

          {menu.map((item) => (
            <div
              key={item.key}
              onClick={() => setActive(item.key)}
              style={{
                ...styles.item,
                background: active === item.key ? "#2563eb" : "transparent",
                color: active === item.key ? "#fff" : "#cbd5e1",
                borderLeft: active === item.key ? "4px solid #2563eb" : "4px solid transparent"
              }}
            >
              <div style={styles.icon}>{item.icon}</div>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* MAIN */}
        <div style={styles.main(dark)}>
          {renderPage()}
        </div>

      </div>
    </div>
  );
}

const styles = {
  wrapper: (dark) => ({
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    fontFamily: "Arial",
    background: dark ? "#0f172a" : "#f1f5f9",
    color: dark ? "white" : "black"
  }),

  topbar: {
    height: "60px",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    borderBottom: "1px solid #e5e7eb"
  },

  topRight: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  darkBtn: {
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#111",
    color: "white"
  },

  search: {
    padding: "8px 10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none"
  },

  avatar: {
    width: "35px",
    height: "35px",
    borderRadius: "50%",
    background: "#2563eb",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold"
  },

  body: {
    display: "flex",
    flex: 1
  },

  sidebar: {
    width: "260px",
    background: "#0f172a",
    padding: "20px",
    color: "white"
  },

  logo: {
    marginBottom: "25px",
    fontSize: "20px"
  },

  item: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px",
    marginBottom: "10px",
    borderRadius: "10px",
    cursor: "pointer"
  },

  icon: {
    width: "25px",
    display: "flex",
    justifyContent: "center"
  },

  main: (dark) => ({
    flex: 1,
    padding: "20px",
    background: dark ? "#0f172a" : "#f1f5f9",
    color: dark ? "white" : "black"
  })
};