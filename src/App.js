import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [data, setData] = useState([]);

  // Fetch data from backend when page loads
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/data");
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) return alert("Please enter both name and email.");

    try {
      const response = await axios.post("http://localhost:5000/api/data", {
        name,
        email,
      });
      setData([...data, response.data]); // Add new entry to UI instantly
      setName("");
      setEmail("");
    } catch (error) {
      console.error("Error adding data:", error);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>ClubConnect Frontend</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <h2>Stored Data:</h2>
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            {item.name} — {item.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
