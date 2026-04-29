import { Link } from "react-router-dom";

function Userlist()
{
    let data=[
        { id : 1, "name" : "chetan"},
        {id : 2, "name" : "lokesh"},
        {id : 3, "name": "pavan"},
        {id : 4, "name": "kunal"}
    ]
    return(
        <>
        {
            data.map((item) => 
            {
                return <ul key={item.id}>
                    <li><Link to={"/users/"+item.id+"/"+item.name}>{item.name}</Link></li>
                </ul>
            })
        }
        </>
    )
}
export default Userlist;