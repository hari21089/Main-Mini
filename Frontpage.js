import React from 'react';
import { Link } from 'react-router-dom';
import './style.css';
import Button from 'react-bootstrap/Button';

const Frontpage = () => {
  return (
    <>
    
    <div className="_main_front_container">
      <div className="_frontpage">
        <h1 className='_ll'>Employee Management System Login:</h1>
        <Link to="/login">
          <Button variant="dark" className="design">Login</Button>
        </Link>

        <Link to="/register">
          <Button variant="dark" className="design">Register</Button>
        </Link>

      </div>
    </div>
    </>
  );
};

export default Frontpage;
