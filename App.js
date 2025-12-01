import logo from './logo.svg';
import './App.css';
import { Routes, Route } from 'react-router-dom';
// import Home from './Home';
import Login from './Login';
// import SalaryDetails from './SalaryDetails';
import EmployeeTable from './EmployeedTable';
import Sidebar from './SideBar';
import Employees from "./Employees";
import Services from './Services';
import DashboardCards from './Dashboardcards';
import Frontpage from './Frontpage';
import Register from './Register'
import Logout from './Logout';
import Main from './Main';



function App() {

  return (
    <>
  
   <Routes>
         <Route path="/" element={<Frontpage />} />
        {/* <Route path="/home" element={<Home />} /> */}
        <Route path="/login" element={<Login />} />
        {/* <Route path="/salary" element={<SalaryDetails />} /> */}
        <Route path="/logout" element={<Logout />} />
        <Route path="/register" element={<Register />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/main" element={<Main/>}/>
        <Route path="/logout" element={<Logout/>}/>
        <Route path="/Frontpage" element={<Frontpage/>}/>
        </Routes>
    {/* <Login/> */}
      
      <div className='_main_container'>
      
      {/* <div style={{ display: "flex", height: "fit-content" }}>
        <Sidebar />

        <div style={{ width: "100%" }}>

          <div style={{ padding: "20px" }}>
            <h1 className='_heading'><b>Employee Management Stystem</b></h1> <br /><br /> 
             <DashboardCards />

          </div>
        </div>
      </div> */}

 

      {/* <div className="App">

      
       </div>  */}
       {/* <div className='_footer'>
        <Services />
      </div> */}

     </div> 
    </>
  );
}

export default App;
