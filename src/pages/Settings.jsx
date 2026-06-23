import { useState, useEffect } from "react";

export default function Settings() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notify, setNotify] = useState(true);

  // Load saved data
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("settings"));
    if (saved) {
      setName(saved.name || "");
      setEmail(saved.email || "");
      setNotify(saved.notify ?? true);
    }
  }, []);

  const saveSettings = () => {
    const data = { name, email, notify };
    localStorage.setItem("settings", JSON.stringify(data));
    alert("Settings Saved Successfully ✅");
  };

  return (
    <div>
      <h1>⚙️ Settings</h1>

      <p style={{ color: "#64748b" }}>
        Manage your profile and preferences.
      </p>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
          maxWidth: "600px"
        }}
      >
        {/* NAME */}
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        {/* EMAIL */}
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        {/* NOTIFICATIONS */}
        <div style={{ marginBottom: "15px" }}>
          <label>
            <input
              type="checkbox"
              checked={notify}
              onChange={() => setNotify(!notify)}
            />{" "}
            Enable Notifications
          </label>
        </div>

        {/* SAVE BUTTON */}
        <button
          onClick={saveSettings}
          style={{
            padding: "10px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            width: "100%"
          }}
        >
          Save Settings
        </button>
      </div>

      {/* PREVIEW */}
      <div
        style={{
          marginTop: "20px",
          background: "#f8fafc",
          padding: "15px",
          borderRadius: "10px"
        }}
      >
        <h3>Preview</h3>
        <p><b>Name:</b> {name}</p>
        <p><b>Email:</b> {email}</p>
        <p><b>Notifications:</b> {notify ? "ON" : "OFF"}</p>
      </div>
    </div>
  );
}