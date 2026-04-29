import { Routes, Route } from "react-router";
import Home from "./Home";
import About from "./About";
import Login from "./Login";
import NavBar from "./NavBar";
import College from "./College";
import Student from "./Students";
import Department from "./Department";
import Details from "./Details";
import UserList from "./UserList";
import UserDetail from "./UserDetail";

export default function App() {
  return (
    <Routes>

      {/* Layout Route */}
      <Route element={<NavBar />}>

        <Route path="/" element={<Home />} />

        {/* Dynamic Routing */}
        <Route path="users" element={<UserList />} />
        <Route path="users/:id/:name" element={<UserDetail />} />

        {/* Nested User Routes */}
        <Route path="user">
          <Route path="about" element={<About />} />
          <Route path="login" element={<Login />} />
        </Route>

      </Route>

      {/* College Nested Routes */}
      <Route path="college" element={<College />}>
        <Route index element={<Student />} />
        <Route path="department" element={<Department />} />
        <Route path="detail" element={<Details />} />
      </Route>

    </Routes>
  );
}
