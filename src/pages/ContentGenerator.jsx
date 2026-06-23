import { useState } from "react";

export default function ContentGenerator() {
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");

  const saveToStorage = (key, value) => {
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    localStorage.setItem(key, JSON.stringify([...existing, value]));
  };

  const generateContent = () => {
    const t = topic.toLowerCase().trim();

    if (!t) {
      alert("Please enter a topic");
      return;
    }

    let generated = "";

    if (t.includes("ai") || t.includes("artificial intelligence")) {
      generated = `
Artificial Intelligence (AI)

Artificial Intelligence is the simulation of human intelligence in machines.

Key Concepts:
• Machine Learning
• Deep Learning
• Natural Language Processing
• Computer Vision

Applications:
• Chatbots
• Self-driving cars
• Healthcare systems
• Recommendation engines

Conclusion:
AI is transforming industries and creating smarter solutions.
`;
    }

    else if (t.includes("blockchain")) {
      generated = `
Blockchain Technology

Blockchain is a decentralized digital ledger used to record transactions securely.

Key Features:
• Decentralization
• Transparency
• Security
• Immutability

Applications:
• Cryptocurrencies
• Supply Chain Management
• Smart Contracts
• Digital Identity

Conclusion:
Blockchain increases trust and security in digital systems.
`;
    }

    else if (t.includes("cyber")) {
      generated = `
Cyber Security

Cyber Security protects systems, networks and data from digital attacks.

Important Areas:
• Network Security
• Data Protection
• Ethical Hacking
• Threat Detection

Benefits:
• Protects sensitive information
• Prevents unauthorized access
• Reduces cyber risks

Conclusion:
Cyber Security is essential in the digital world.
`;
    }

    else if (t.includes("react")) {
      generated = `
React JS

React is a JavaScript library used for building user interfaces.

Core Features:
• Components
• State Management
• Virtual DOM
• Reusable UI

Advantages:
• Fast Rendering
• Easy Maintenance
• Large Community

Conclusion:
React is one of the most popular frontend technologies.
`;
    }

    else {
      generated = `
${topic}

Introduction:
${topic} is an important subject that contributes to innovation and development.

Main Concepts:
• Fundamentals of ${topic}
• Applications of ${topic}
• Advantages and Challenges
• Future Trends

Benefits:
• Improves knowledge
• Enhances practical skills
• Supports professional growth

Conclusion:
${topic} plays a significant role in modern education and technology.
`;
    }

    // 🔥 SAVE TO STATE
    setContent(generated);

    // 🔥 SAVE FOR DASHBOARD SYNC
    saveToStorage("content", generated);
  };

  return (
    <div>
      <h1>🧠 Content Generator</h1>

      <p style={{ color: "#64748b" }}>
        Generate educational content instantly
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
            marginBottom: "10px"
          }}
        />

        <button
          onClick={generateContent}
          style={{
            padding: "10px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Generate Content
        </button>
      </div>

      {content && (
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            marginTop: "20px",
            whiteSpace: "pre-line"
          }}
        >
          <h2>Generated Content</h2>
          {content}
        </div>
      )}
    </div>
  );
}