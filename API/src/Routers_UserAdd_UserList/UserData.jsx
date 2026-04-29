import { Route, Routes, NavLink } from "react-router-dom";
import './App.css'
import UserAdd from "./UserAdd";
import UserList from "./UserList";

// Run this command
  //  npx json-server --watch db.json --port 3000

export default function UserData() {


  return (
    <div>
      <ul className='nav-list'>
        <li>
          <NavLink to="/">List</NavLink>
        </li>
        <li><NavLink to="/add">Add User</NavLink></li>
      </ul>

     <Routes>
      <Route path="/" element={<UserList />} />
      <Route path="/add" element={<UserAdd />} />
     </Routes>
    
   </div>
  )
}
