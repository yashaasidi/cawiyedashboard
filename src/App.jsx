
import React from "react";                  // ✅ import React
import { Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Appointment from "./components/appointment";
import BlogPosts from "./components/blog";
import StaffList from "./components/stafflist";
import AddNewStaff from "./components/addnewstaff";
import Leaderboard from "./components/leadepord";
import Solutions from "./components/solution";
import AddSolutions from "./components/addsolution";
import AppointmentForm from "./components/AppointmentForm";
// import Appointment from "./components/appointment"
  
function App(){
return(
    <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/appointments" element={<Appointment/>}/>
        <Route path="/blogs" element={<BlogPosts/>}></Route>
        <Route path="/staff/list" element={<StaffList/>}/>
        <Route path="/newstaff" element={<AddNewStaff/>}></Route>
        <Route path="/staff/leaderboard" element={<Leaderboard/>}></Route>
        <Route path="/solutions" element={<Solutions/>}/>
        <Route path="/add/solution" element={<AddSolutions/>}></Route>
        <Route path="/addappointment"  element={<AppointmentForm/>}></Route>

    </Routes>

)
    

  
  
}
export default App