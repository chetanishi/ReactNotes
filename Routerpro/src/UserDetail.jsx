import { Link ,useParams } from "react-router"



export default function UserDetail(){
    
  let paramsData=useParams();
  console.log(paramsData.id);

    return<div style={{marginLeft:10}}>
        <h1>User Detail Page</h1>
       <h2>Users id : {paramsData.id}</h2>
       <h2>User Name : {paramsData.name}</h2>
       <h2><Link to='/users/'>Back</Link></h2>
    </div>
}