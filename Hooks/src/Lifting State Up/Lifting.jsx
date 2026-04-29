import { useState } from "react"
import AddUser from "./Adduser";
import DisplayUser from "./DisplayUser";

function Lifting() {
  const [user,setUser]=useState('')
  return (
    <div>
     <AddUser setUser={setUser} />
     <DisplayUser  user={user}/>
    </div>

  );
}
export default Lifting;