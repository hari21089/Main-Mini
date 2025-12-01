import React, { useState } from "react";
import Button from 'react-bootstrap/Button';
import './style.css';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";



const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // VALIDATION FUNCTION
  const validate = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    // If no errors -> proceed
    if (Object.keys(validationErrors).length === 0) {
      alert("Login Successful!");

      // Navigate to next router page
      navigate("/main");
    }
  };

  return (
           
    <div className="_maincontainer">
        <div className="_subb">
    <div style={{ width: "500px", margin: "50px auto" }} className="_subcontainer">
      <h2 className="_login">Login </h2><br />

    <form onSubmit={handleSubmit}>

        <label>User Name:</label>
        <input
          type="text"
          value={formData.username}
          onChange={(e) =>
            setFormData({ ...formData, username: e.target.value })
          }
        /> <br/><br/>
        {errors.username && <p style={{ color: "red" }}>{errors.username}</p>}

        <label>Password:</label>
        <input
          type="password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        /><br/><br/>
        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
        
                <Button as="input" type="submit" value="Submit" href="/main"/><br /><br />
      </form>
      </div>
    </div>
    </div>
             

  );
};

export default Login;