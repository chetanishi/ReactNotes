// App.js
import UserProfile from "./UserProfile";

function App2() {
  const user = {
    id: 101,
    name: "Chetan Ishi",
    age: 21,
    email: "chetan@example.com",
    address: {
      city: "Pune",
      state: "Maharashtra"
    }
  };

  return (
    <div>
      <h1>Props with Object Example</h1>
      <UserProfile user={user} />
    </div>
  );
}

export default App2;
