
import "./App.css";
import UserList from "./UserList";
import UserAdd from "./UserAdd";
import {NavLink, Route, Routes } from "react-router";
import UserEdit from "./UserEdit";

export default function App()
 {

  return (
    <div>
      <ul className="nav-list">
        <li>
          <NavLink to="/">List</NavLink>
          </li>
          <li>
            <NavLink to="/add">Add User</NavLink>
          </li>
      </ul>
     <Routes>
      <Route path="/" element={<UserList/>} />
      <Route path="/add" element={<UserAdd/>} />
       <Route path="/edit/:id" element={<UserEdit/>} />
       </Routes>
     
    </div>
  );
}
