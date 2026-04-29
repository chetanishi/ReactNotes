import {  Route, Routes } from "react-router-dom";
import NavBar from "./NavBar";
import Home from "./Home";
import About from "./About";
import Userlist from "./Userlist";
import Userdetails from "./Userdetails";



function App()
{
    return(
    
        <Routes>
            <Route element={<NavBar/>}>
            <Route path="/" element={<Home/>} />
            <Route path="about" element={<About/>} />
            <Route path="users" element={<Userlist/>} />
            <Route path="users/:id/:name" element={<Userdetails/>}  />
            </ Route>
        </Routes>
    
    )
}

export default App;