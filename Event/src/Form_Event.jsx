import { useState } from "react";

function FormDemo() {
  const [name, setName] = useState('');

  function handleSubmit(e) {
    e.preventDefault(); // stop page reload
    alert(`Hello, ${name}!`);
  }

  return (
    <form onSubmit={handleSubmit} onReset={() => setName('')}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        placeholder="Your name"
      />
      <button type="submit">Send</button>
      <button type="reset">Reset</button>
    </form>
  );
}

export default FormDemo;