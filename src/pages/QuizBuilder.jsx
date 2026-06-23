import { useState } from "react";

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function QuizBuilder() {
  const [topic, setTopic] = useState("");
  const [quiz, setQuiz] = useState(null);

  const generateQuiz = () => {
    if (!topic.trim()) return;

    const base = [
      "What is",
      "Why is",
      "How does",
      "Where is",
      "When is"
    ];

    const opts = [
      ["A concept", "A system", "A process", "All of these"],
      ["Very important", "Not useful", "Optional", "Confusing"],
      ["Used in real life", "Only theory", "Not applied", "Outdated"],
      ["Education", "Industry", "Research", "All fields"]
    ];

    const questions = Array.from({ length: 5 }, (_, i) => ({
      q: `${randomFrom(base)} ${topic}?`,
      options: opts[i % opts.length],
      answer: opts[i % opts.length][0]
    }));

    const newQuiz = {
      id: Date.now(),
      topic,
      questions
    };

    // 🔥 LOAD OLD DATA
    const saved = JSON.parse(localStorage.getItem("quizzes") || "[]");

    // 🔥 UPDATE LIST
    const updated = [...saved, newQuiz];

    // 🔥 SAVE (IMPORTANT FOR DASHBOARD)
    localStorage.setItem("quizzes", JSON.stringify(updated));

    setQuiz(newQuiz);
  };

  return (
    <div>
      <h1>📝 AI Quiz Builder</h1>

      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Enter topic"
        style={{
          padding: "10px",
          width: "100%",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <button
        onClick={generateQuiz}
        style={{
          marginTop: 10,
          padding: "10px 20px",
          background: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Generate AI Quiz
      </button>

      {quiz && (
        <div style={{ marginTop: 20 }}>
          <h3>{quiz.topic} Quiz</h3>

          {quiz.questions.map((q, i) => (
            <div key={i} style={{ marginTop: 15 }}>
              <b>{i + 1}. {q.q}</b>

              <div style={{ marginTop: 8 }}>
                {q.options.map((o, j) => (
                  <div key={j}>⭕ {o}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}