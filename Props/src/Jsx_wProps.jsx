// App.js
import Message from "./Message";

function Msg() {
  const morningMessage = <p><b>Good Morning, Chetan!</b></p>;
  const eveningMessage = <p style={{ color: "blue" }}>Good Evening!</p>;

  return (
    <div>
      <h1>Passing JSX with Props</h1>
      <Message content={morningMessage} />
      <Message content={eveningMessage} />
    </div>
  );
}

export default Msg;
