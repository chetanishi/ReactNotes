import { useEffect, useState } from "react";
import { useNavigate } from "react-router";


export default function UserList() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate=useNavigate();
    const url = "http://localhost:3000/users";   // firstly go in API01 folder in cmd and type there npx json-server db.json and install after it give path click on this path and check result


  useEffect(() => {
    setLoading(true);
    getUserData();
  }, []);

  const getUserData = async () => {
    const response = await fetch(url);
    const data = await response.json();

    setUserData(data);
    setLoading(false);
  };

  const deleteUser=async (id) =>{
    const response=await fetch(url+"/"+id,{
      method:'delete'
    })
    response= await response.json()
    if(response)
    {
      alert('Record deleted')
    }
    getUserData()
  }

  const editUser=(id) => {
    navigate("/edit/"+id)
  }

  return (
    <div>
      <h1>User List</h1>

      <ul className="user-list user-list-head">
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
        <li>Action</li>
      </ul>

      {loading ? (
        <h2>Data Loading...</h2>
      ) : (
        userData.map((user) => (

          <ul key={user.email} className="user-list">
            <li>{user.name} {user.name.last}</li>
            <li>{user.age}</li>
            <li>{user.email}</li>
            <li>
              <button onClick={(id)=> deleteUser(user.id)}>Delete</button>
               <button onClick={(id)=> editUser(user.id)}>Edit</button>
            </li>
          </ul>
        ))
      )}
    </div>
  );
}
