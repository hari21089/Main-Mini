import React from "react";

const DashboardCardss = () => {
  const cards = [
    {
      title: "Total Department",
      value: 6,
      bg: "#f59e0b", // Orange
      icon: "📁",
    },
    {
      title: "Total Employees",
      value: 14 ,
      bg: "#3b82f6", // Blue
      icon: "👥",
    },
    {
      title: "Inprogress Task",
      value: 1,
      bg: "#ec4899", // Pink
      icon: "📄",
    },
    {
      title: "Completed Task",
      value: 3,
      bg: "#10b981", // Green
      icon: "✔️",
    },
  ];

  return (
    <div style={styles.container} id="_employeeimages">
      {cards.map((item, index) => (
        <div key={index} style={{ ...styles.card, background: item.bg }}>
          <div style={styles.left}>
            <div style={styles.icon}>{item.icon}</div>
          </div>

          <div style={styles.right}>
            <h2 style={styles.value}>{item.value}</h2>
            <p style={styles.title}>{item.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    display: "flex",
    alignItems: "center",
    padding: "20px",
    borderRadius: "10px",
    color: "white",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    cursor: "pointer",
  },
  left: {
    fontSize: "40px",
    marginRight: "15px",
  },
  icon: {
    fontSize: "42px",
  },
  right: {
    textAlign: "left",
  },
  value: {
    margin: 0,
    fontSize: "28px",
    fontWeight: "bold",
  },
  title: {
    margin: 0,
    fontSize: "15px",
  },
};

export default DashboardCardss;
