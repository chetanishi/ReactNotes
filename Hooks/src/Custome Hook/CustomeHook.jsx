import useToggle from "./Toggle"




export default function CustomeHook() {

  const [value,toggleValue]=useToggle(true);
  
  return (
    <div>
      <button onClick={toggleValue}>Toggle Heading</button>
      <button onClick={() => toggleValue(false)}>Hide Heading</button>
      <button onClick={() => toggleValue(true)}>Show Heading</button>
      {value ? <h1>Custom hook in reactJS</h1> : null}
    
    </div>
  );

}