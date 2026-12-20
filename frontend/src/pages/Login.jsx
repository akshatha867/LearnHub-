import React from "react";
import "./Login.css";

function Login() {
  return (
    <form className="login-form">
      <h1 className="heading">Login</h1>

      <div className="form-group">
        <label htmlFor="email">Enter email:</label>
        <input
          type="email"
          name="email"
          className="input"
          id="email"
          placeholder="Enter your email"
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
        />
      </div>

      <button className="btn">Login </button>
    </form>
  );
}

export default Login;
