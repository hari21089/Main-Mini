import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const AttendanceDashboard = () => {
  const total = 14;
  const present = 13;
  const absent = 1;
  const late = 1;

  const chartData = {
    labels: ["Present", "Absent", "Late"],
    datasets: [
      {
        data: [present, absent, late],
        backgroundColor: ["#4bc0c0", "#ff6384", "#ffcd56"],
        hoverBackgroundColor: ["#4bc0c0", "#ff6384", "#ffcd56"],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }} id="_attendance">
      <h2>Employee Attendance Dashboard</h2>

      {/* Cards */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <Card title="Total Employees" value={total} color="#007bff" />
        <Card title="Present" value={present} color="#28a745" />
        <Card title="Absent" value={absent} color="#dc3545" />
        <Card title="Late Comers" value={late} color="#17a2b8" />
      </div>

      {/* Charts */}
      <div
        style={{
          marginTop: "40px",
          display: "flex",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        <ChartCard title="Last 7 days Attendance" data={chartData} />
        <ChartCard title="Monthly Attendance" data={chartData} />
        <ChartCard title="Late Comers (7 Days)" data={chartData} />
      </div>
    </div>
  );
};

// Card Component
const Card = ({ title, value, color }) => (
  <div
    style={{
      flex: 1,
      padding: "20px",
      borderRadius: "10px",
      backgroundColor: color,
      color: "white",
      textAlign: "center",
    }}
  >
    <h3>{value}</h3>
    <p>{title}</p>
  </div>
);

// Chart Component
const ChartCard = ({ title, data }) => (
  <div
    style={{
      width: "300px",
      height: "300px",
      padding: "10px",
      borderRadius: "10px",
      background: "#fff",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    }}
  >
    <h4 style={{ textAlign: "center" }}>{title}</h4>
    <div style={{ width: "100%", height: "80%" }}>
      <Doughnut data={data} options={{ responsive: true }} />
    </div>
  </div>
);

export default AttendanceDashboard;
