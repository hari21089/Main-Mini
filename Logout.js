import React from 'react'
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
const Logout = () => {
  return (
    <div className='_logout'>

      <div className='_lovoutcover'>

        <h1 className='_logout_content'><b>Logout Successfully....</b></h1><br /><br />
        <div className="d-flex gap-2 mb-2 _logoutbutton">
          <Link to="/Frontpage">
            <p><Button variant="primary" size="lg" className='_button'>
              Back
            </Button></p>
          </Link>

        </div>

      </div>
    </div>
  )
}

export default Logout