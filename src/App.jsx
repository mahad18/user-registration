import { useState } from "react";
import "./index.css"; // make sure this imports the CSS

export default function UserRegistration() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [users, setUsers] = useState([]);

  const addUser = () => {
    if (!name || !email || !age) return;
    setUsers([...users, { name, email, age }]);
    setName("");
    setEmail("");
    setAge("");
  };

  const deleteUser = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <h1>User Registration</h1>

      {/* Form */}
      <div className="form-container">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button onClick={addUser}>Add User</button>
      </div>

      {/* User Cards */}
      <div className="cards-container">
        {users.length === 0 && <p>No users added yet.</p>}
        {users.map((user, i) => (
          <div key={i} className="card">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <button onClick={() => deleteUser(i)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}