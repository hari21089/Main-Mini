import React from "react";

const Sidebar = () => {
  return (
    <div className="sidebar" style={styles.sidebar} fixed="top">
      <h2  className="logo" style={styles.title}>EMS</h2>

      <ul style={styles.menu}>
        <li><a href="_counte" className="_aa">Dashboard</a></li><hr/>
        <li><a href="#_employeeimages" className="_aa">Employees</a></li><hr/>
        <li><a href="#_manageemployee" className="_aa">Manage Employee</a></li><hr/>
        <li><a href="#_attendance" className="_aa">Attendance</a></li><hr/>
        <li><a href="#_address" className="_aa">Adddress</a></li><hr/>
        <li><a href="/logout" className="_aa">Logout</a></li><hr/>
      </ul>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "220px",
    background: "#1e293b",   // FIXED (removed broken character)
    color: "#fff",
    height: "auto",
    padding: "20px"
    
  },

  title: {
    marginBottom: "30px"
  },

  menu: {
    listStyle: "none",
    padding: 0,
    lineHeight: "40px"
  }
};

export default Sidebar;

