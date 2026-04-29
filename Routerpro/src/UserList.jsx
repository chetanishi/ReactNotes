import { Link } from "react-router"

export default function UserList(){
    const userData= [
        {id:1, name:'Anil'},
        {id:2, name:'Pavan'},
        {id:3, name:'Shivam'},
        {id:4, name:'Kunal'},
        {id:5, name:'Bharat'}
    ]
    return<div style={{marginLeft:10}}>
        <h1>User List Page</h1>
        {
            userData.map((item,index) => (
                <div>
                 <h4><Link to={"/users/"+item.id+'/'+item.name}>{item.name}</Link></h4>    
                </div> 
            ))
        }
    </div>
}