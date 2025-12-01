import React from "react";

const EmployeeTable = () => {
  const employees = [
    { id: 1, name: "Hari", role: "Developer", status: "Active" },
    { id: 2, name: "Ravi", role: "Designer", status: "Active" },
    { id: 3, name: "Priya", role: "HR", status: "On Leave" },
  ];

  return (
    <table style={styles.table} >
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Role</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {employees.map(emp => (
          <tr key={emp.id}>
            <td>{emp.id}</td>
            <td>{emp.name}</td>
            <td>{emp.role}</td>
            <td>{emp.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const styles = {
  table: {
    width: "100%",
    marginTop: "25px",
    background: "#fff",
    borderCollapse: "collapse",
    boxShadow: "0 0 10px #ddd"
  },
  thtd: {
    padding: "10px",
    border: "1px solid #ddd"
  }
};

export default EmployeeTable;
