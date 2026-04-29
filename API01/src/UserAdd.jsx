

function UserAdd()
{
 const addUser=async () =>{
        console.log(name,age,email);
        const url='http://localhost:3000/users/';
        let response=await fetch(url,{
            method:'Post',
            body:JSON.stringify({name,age,email})
        })

        response= await response.json();
        if(response)
        {
            alert("New user added");
        }
    }

    return(
        <div style={{textAlign:'center'}} >
        <h1>Add New User</h1>
        <input type="text"  onChange={(e)=> setName(e.target.value)}  placeholder="Enter name"/> <br /><br />
        <input type="text"  onChange={(e)=> setAge(e.target.value)} placeholder="Enter age"/> <br /> <br />
        <input type="text" onChange={(e)=> setEmail(e.target.value)}  placeholder="Enter email"/> <br /> <br />
        <button onClick={addUser}>Add User</button>
        </div>

    )
}

export default UserAdd;