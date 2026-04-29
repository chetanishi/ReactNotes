import { useParams } from "react-router-dom";


function Userdetails()
{
    let paramsData=useParams();
    console.log(paramsData.id);
    return(
        <>
          <h1>User id: {paramsData.id}</h1>
          <h1>User name: {paramsData.name}</h1>
        </>
    )
}
export default Userdetails;