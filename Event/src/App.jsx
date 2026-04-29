import { useState } from 'react'

import FormDemo from "./Form_Event"

function App() {

  function Event()
  {
    alert('Hello')
  }

  const Myevent=(name) =>
  {
    alert(name)
  }

  return (
    <>
     <button onClick={Event}>Click Me</button>
     <button onClick={() => Myevent("Hii Everybody")}>Click_On_Me</button>
     <FormDemo />
    </>
  )
}

export default App
