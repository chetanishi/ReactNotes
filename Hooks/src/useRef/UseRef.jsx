import { useEffect, useRef, useState } from "react";

function Useref() {

const  inputRef=useRef(null);
const h1Ref= useRef(null);

const inputHandler= () => {
    console.log(inputRef);
    inputRef.current.focus();
    inputRef.current.style.color='blue'
    inputRef.current.style.border='1px solid red'
}

  const toggleHandler= () => {
    if(inputRef.current.style.display!='none')
    {
        inputRef.current.style.display='none'
    } else
    {
        inputRef.current.style.display='inline';
    }
  }

  const  h1handler= () =>{
      h1Ref.current.style.color='red';
  }

 return (
    <div>
     <h1>UseRef</h1>
         <button onClick={toggleHandler}>Toggle</button>

        <input ref={inputRef} type="text" placeholder="enter name" />
        <button onClick={inputHandler}>Focus on input field</button>

        <h1 ref={h1Ref}>Chetan</h1>
        <button onClick={h1handler}>Handler</button>
    </div>
  )
}

export default Useref;