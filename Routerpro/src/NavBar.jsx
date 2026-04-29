// Nested navigation with react router 04

import { NavLink, Outlet } from "react-router";
import './header.css'
export default function NavBar() {
    return <div>
        <div className="header">
            <div>
                <NavLink className="Link" to={"/"}><h2>Logo</h2></NavLink>
            </div>
            <div>
                <ul>
                    <li>
                        <NavLink className="Link" to="/">Home</NavLink>
                    </li>
                    <li>
                        <NavLink className="Link" to="/user/login">Login</NavLink>
                    </li>
                    <li>
                        <NavLink className="Link" to="/user/about">About</NavLink>
                    </li>

                    <li>
                        <NavLink className="Link" to="/college">College</NavLink>
                    </li>

                    <li>
                        <NavLink className="Link" to="/users">Users</NavLink>
                    </li>

                </ul>
            </div>
        </div>
        <Outlet />
    </div>
}