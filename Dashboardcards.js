import React from "react";
import Card from 'react-bootstrap/Card';
import DashboardCardss from "./DashboardCardss";
import Employees from "./Employees";
import AttendanceDashboard from "./AttendanceDashboard";
import CarouselSlider from "./CarouselSlider";
import Sidebar from "./SideBar";



const DashboardCards = () => {
  const cards = [
    { title: "Total Employees", value: 14 },
    { title: "Active Today", value: 13},
    { title: "On Leave", value: 1 },
  ];
  const cardss = [
    {
      title: "Total Department",
      value: 8,
      bg: "#f59e0b", // Orange
      icon: "📁",
    },
    {
      title: "Total Employees",
      value: 16,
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
<>
    <div style={styles.wrapper} id="_counte">
      {cards.map((item, index) => (
        <div key={index} style={styles.card}>
          <h2>{item.value}</h2>
          <p>{item.title}</p>
        </div>
      ))}
    </div><br/>
    <div style={{ display: "flex", height: "fit-content" }}>
       
        <div style={{ width: "100%" }}>

          <div style={{ padding: "20px" }}>
           
            

          </div>
        </div>
      </div>
    <div className="_dashboardcontainer">
     <DashboardCardss/>
    </div><br/><br/><br/>
    <div className="_deptimage">
       <CarouselSlider/>
    </div><br/><br/><br/>
    <div className="_addemployee">
        <Employees/>
    </div><br/><br/><br/>
    <div className="_Attendance">
              <AttendanceDashboard />
    </div>
    </>
    
  );
};

const styles = {
  wrapper: {
    display: "flex",
    gap: "20px",
    marginTop: "20px"
  },
  card: {
    padding: "20px",
    background: "#fff",
    boxShadow: "0 0 10px #ddd",
    borderRadius: "8px",
    width: "200px"
  }
   
  
};

export default DashboardCards;
