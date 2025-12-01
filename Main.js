import React from 'react'
import DashboardCards from './Dashboardcards'
import Sidebar from './SideBar'
import Services from './Services'

const Main = () => {
  return (
    <div>
           <div style={{ display: "flex", height: "fit-content" }}>
        <Sidebar />

        <div style={{ width: "100%" }}>

          <div style={{ padding: "20px" }}>
            <h1 className='_heading'><b>Employee Management Stystem</b></h1> <br /><br /> 
             <DashboardCards />

          </div>
        </div>
      </div>
<div className='_footer'>
        <Services />
      </div>

    </div>
  )
}

export default Main