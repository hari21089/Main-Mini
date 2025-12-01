import React, { useState } from "react";
import './style.css';
import Button from 'react-bootstrap/Button';
import { useNavigate } from "react-router-dom";
const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
const navigate = useNavigate();
  const [errors, setErrors] = useState({});

  // Input change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation function
  const validate = () => {
    let newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Confirm Password is required";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Registration Successful!");
      navigate("/main");
      console.log(formData);
    }
  };

  return (
    <>
      <div className="_registercontainer">
        <div style={{ width: "600px", margin: "40px auto" }}>
          <h2>New User Registration</h2><br />
            <div className="_register_blur">
          <form onSubmit={handleSubmit} className="_register_border">
            {/* Username */}
            <b><label>UserName:</label></b><br /><br />
            <input
              type="text"
              name="username"
              placeholder="Enter Username"
              value={formData.username}
              onChange={handleChange}
            /><br />
            {errors.username && <p style={{ color: "red" }}>{errors.username}</p>}
            <br />

            {/* Email */}
            <b><label>Email:</label></b><br /><br />
            <input
              type="text"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
            /><br />
            {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
            <br />

            {/* Password */}
            <b><label>Password:</label></b><br /><br />
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
            <br /><br /><br />

            {/* Confirm Password */}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            /><br />
            {errors.confirmPassword && (
              <p style={{ color: "red" }}>{errors.confirmPassword}</p>
            )}
            <br /><br />

            <div className="d-grid gap-2">
              <Button variant="primary" size="lg" type="submit">
                Submit
              </Button>


            </div>
          </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
