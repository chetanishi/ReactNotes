import User from "./Child";

function Defaultprop()
{
    return(
        <>
       <p> <User name='xyz' />  </p>
       <p>  <User /> </p>
        </>
    )
}

export default Defaultprop;