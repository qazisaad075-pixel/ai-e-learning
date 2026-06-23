export default function Sidebar({ menu, active, setActive }) {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>⚡ AI SaaS</h2>

      {menu.map((item, i) => {
        const isActive = active === item.name;

        return (
          <div
            key={i}
            onClick={() => setActive(item.name)}
            style={{
              ...styles.item,
              background: isActive ? "#2563eb" : "transparent",
              color: isActive ? "white" : "#cbd5e1",
              transform: isActive ? "scale(1.03)" : "scale(1)"
            }}
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  sidebar: {
    width: "260px",
    background: "#0f172a",
    color: "white",
    padding: "20px",
    height: "100vh"
  },

  logo: {
    marginBottom: "30px",
    fontSize: "20px"
  },

  item: {
    display: "flex",
    gap: "10px",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    marginBottom: "8px",
    transition: "0.2s"
  }
};