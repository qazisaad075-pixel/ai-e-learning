import { useState, useEffect } from "react";

export default function Courses() {
  const [subject, setSubject] = useState("");
  const [courses, setCourses] = useState([]);

  // 🔥 LOAD FROM LOCALSTORAGE ON START
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("courses") || "[]");

    if (saved.length > 0) {
      setCourses(saved);
    } else {
      // default course if nothing exists
      const defaultCourse = [
        {
          id: 1,
          title: "Artificial Intelligence",
          level: "Beginner",
          progress: 0,
          enrolled: false
        }
      ];

      setCourses(defaultCourse);
      localStorage.setItem("courses", JSON.stringify(defaultCourse));
    }
  }, []);

  const createCourse = () => {
    if (!subject.trim()) {
      alert("Please enter a subject");
      return;
    }

    const newCourse = {
      id: Date.now(),
      title: subject,
      level: "Beginner",
      progress: 0,
      enrolled: false
    };

    const updated = [...courses, newCourse];

    setCourses(updated);
    setSubject("");

    // 🔥 SAVE TO LOCALSTORAGE (DASHBOARD FIX)
    localStorage.setItem("courses", JSON.stringify(updated));
  };

  const enrollCourse = (id) => {
    const updated = courses.map((course) =>
      course.id === id
        ? {
            ...course,
            enrolled: true,
            progress: 25
          }
        : course
    );

    setCourses(updated);

    // 🔥 KEEP DASHBOARD LIVE SYNC
    localStorage.setItem("courses", JSON.stringify(updated));
  };

  return (
    <div>
      <h1>📚 Course Management</h1>

      <p style={{ color: "#64748b" }}>
        Create and manage courses for any subject.
      </p>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
          marginBottom: "20px"
        }}
      >
        <input
          type="text"
          placeholder="Enter Subject (Physics, Math, AI, etc.)"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "12px"
          }}
        />

        <button
          onClick={createCourse}
          style={{
            padding: "10px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Create Course
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
          gap: "20px"
        }}
      >
        {courses.map((course) => (
          <div
            key={course.id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
            }}
          >
            <h3>{course.title}</h3>

            <p>
              <strong>Level:</strong> {course.level}
            </p>

            <p>
              <strong>Progress:</strong> {course.progress}%
            </p>

            <div
              style={{
                width: "100%",
                height: "10px",
                background: "#e5e7eb",
                borderRadius: "10px",
                overflow: "hidden",
                marginBottom: "15px"
              }}
            >
              <div
                style={{
                  width: `${course.progress}%`,
                  height: "100%",
                  background: "#2563eb"
                }}
              />
            </div>

            {course.enrolled ? (
              <button
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "#16a34a",
                  color: "white",
                  border: "none",
                  borderRadius: "8px"
                }}
              >
                ✅ Enrolled
              </button>
            ) : (
              <button
                onClick={() => enrollCourse(course.id)}
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                Enroll Now
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}