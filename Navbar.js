import React from "react";

const Navbar = () => {
  return (
    <div style={styles.nav}>
      <h3>Employee Management Dashboard</h3>
    </div>
  );
};

const styles = {
  nav: {
    width: "100%",
    background: "#f1f5f9",
    padding: "15px 20px",
    borderBottom: "1px solid #ddd"
  }
};

export default Navbar;
