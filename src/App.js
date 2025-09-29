import React, { useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [userDetails, setUserDetails] = useState({
    Username: "",
    Age: "",
    Email: "",
    Mobile: "",
    Password: "",
  });

  const handleChange = ({ target: { name, value } }) => {
    setUserDetails({ ...userDetails, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    const postedData = await axios.post(`http://localhost:3000/demo`, userDetails);

    console.log(postedData);
    
  };

  return (
    <div className="main_container">
      <form onSubmit={handleSubmit}>
        <h2>User Register</h2>
        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">
            Username
          </label>
          <input
            type="text"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            value={userDetails.Username}
            name="Username"
            onChange={handleChange}
          />
        </div>
        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">
            Age
          </label>
          <input
            type="number"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            value={userDetails.Age}
            name="Age"
            onChange={handleChange}
          />
        </div>
        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">
            Email address
          </label>
          <input
            type="email"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            value={userDetails.Email}
            name="Email"
            onChange={handleChange}
          />
        </div>
        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">
            Mobile
          </label>
          <input
            type="number"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            value={userDetails.Mobile}
            name="Mobile"
            onChange={handleChange}
          />
        </div>
        <div class="mb-3">
          <label for="exampleInputPassword1" class="form-label">
            Password
          </label>
          <input
            type="password"
            class="form-control"
            id="exampleInputPassword1"
            value={userDetails.Password}
            name="Password"
            onChange={handleChange}
          />
        </div>
        <button type="submit" class="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
