import { NavLink, Outlet } from "react-router";

 function NavBar()
 {
    return(
        <>
        <NavLink to={'/'}>home</NavLink>  <br />
        <NavLink to="/about">About</NavLink>  <br />
        <NavLink to="/users">User</NavLink>
        <Outlet/>
        </>
    )
 }

  export default NavBar;