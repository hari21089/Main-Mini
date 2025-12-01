import React, { useState } from "react";
import Button from 'react-bootstrap/Button';

const Employees = () => {
  // Initial employee list
  const [employees, setEmployees] = useState([
    { id: 1, name: "Hari", role: "Developer", status: "Active" },
    { id: 2, name: "Arun", role: "Designer", status: "Inactive" },
    { id: 3, name: "Saran", role: "Designer", status: "Active" },
  ]);

  // Form Data
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    status: "Active",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add employee
  const handleSubmit = (e) => {
    e.preventDefault();

    // Auto increment ID
    const newId =
      employees.length > 0
        ? Math.max(...employees.map((emp) => emp.id)) + 1
        : 1;

    const newEmployee = {
      id: newId,
      ...formData,
    };

    setEmployees([...employees, newEmployee]);

    // Reset form
    setFormData({ name: "", role: "", status: "Active" });
  };

  // Delete employee
  const handleDelete = (id) => {
    const updatedList = employees.filter((emp) => emp.id !== id);
    setEmployees(updatedList);
  };

  return (
    <div style={{ width: "80%", margin: "auto", marginTop: "40px" }}>
      <h2>Employee Management</h2>

      {/* Add Employee Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Employee Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        &nbsp;
        <input
          type="text"
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
          required
        />
        &nbsp;
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        &nbsp;<br/><br/><br/>
        <Button as="input" type="submit" value="AddEmployee" />
      </form>

      {/* Employee Table */}
      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Status</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.role}</td>
              <td>{emp.status}</td>
              <td>
                <button
                  style={{
                    background: "red",
                    color: "white",
                    padding: "5px 10px",
                    border: "none",
                  }}
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Employees;
