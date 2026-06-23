import { useState } from "react";

export default function VideoScripts() {
  const [topic, setTopic] = useState("");
  const [info, setInfo] = useState("");

  const searchVideo = () => {
    if (!topic.trim()) {
      alert("Please enter a topic");
      return;
    }

    const query = encodeURIComponent(topic);

    window.open(
      `https://www.youtube.com/results?search_query=${query}`,
      "_blank"
    );

    const t = topic.toLowerCase();

    if (t.includes("ai")) {
      setInfo(`
Artificial Intelligence (AI)

Important Topics:
• Machine Learning
• Deep Learning
• NLP
• Computer Vision

Applications:
• Chatbots
• Self Driving Cars
• Healthcare
• Robotics

Career Paths:
• AI Engineer
• Data Scientist
• ML Engineer
      `);
    } else if (t.includes("react")) {
      setInfo(`
React JS

Important Topics:
• Components
• Props
• State
• Hooks

Projects:
• Dashboards
• E-commerce Websites
• SaaS Platforms

Career Paths:
• Frontend Developer
• React Developer
      `);
    } else if (t.includes("cyber")) {
      setInfo(`
Cyber Security

Important Topics:
• Ethical Hacking
• Network Security
• Penetration Testing
• Threat Analysis

Career Paths:
• Security Analyst
• Ethical Hacker
• SOC Engineer
      `);
    } else if (t.includes("blockchain")) {
      setInfo(`
Blockchain

Important Topics:
• Bitcoin
• Ethereum
• Smart Contracts
• Web3

Career Paths:
• Blockchain Developer
• Smart Contract Engineer
      `);
    } else {
      setInfo(`
${topic}

Key Learning Areas:

• Introduction
• Core Concepts
• Real World Applications
• Industry Usage
• Future Trends

This topic is widely used in education and technology sectors.
      `);
    }
  };

  return (
    <div>
      <h1>🎥 Video Learning Center</h1>

      <p style={{ color: "#64748b" }}>
        Search videos and learn important concepts instantly.
      </p>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px"
        }}
      >
        <input
          type="text"
          placeholder="Enter Topic..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "12px"
          }}
        />

        <button
          onClick={searchVideo}
          style={{
            padding: "10px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Search Videos
        </button>
      </div>

      {info && (
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            marginTop: "20px",
            whiteSpace: "pre-line"
          }}
        >
          <h2>📖 Learning Summary</h2>
          {info}
        </div>
      )}
    </div>
  );
}