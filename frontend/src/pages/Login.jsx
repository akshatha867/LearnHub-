import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  let handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted");
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1 className="heading">Login</h1>

      <div className="form-group">
        <label htmlFor="email">Enter email:</label>
        <input
          type="email"
          name="email"
          className="input"
          id="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="password">Enter password:</label>
        <input
          type="password"
          name="password"
          className="input"
          id="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button className="btn">Login </button>
    </form>
  );
}

export default Login;
