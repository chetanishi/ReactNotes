// UserProfile.js
function UserProfile({ user }) {
  const { name, age, email, address } = user;

  return (
    <div>
      <h2>User Profile</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
      <p>City: {address.city}</p>
      <p>State: {address.state}</p>
    </div>
  );
}

export default UserProfile;
