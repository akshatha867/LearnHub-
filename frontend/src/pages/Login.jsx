import React, { useState } from "react";
import "./Login.css";
import axios from "axios";
import { base_url, ROLE } from "../utils/constants.js";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      let response = await axios.post(`${base_url}/api/auth/login`, {
        email: email,
        password: password,
      });

      let responseCode = response.data.responseCode;
      if (responseCode !== 200) {
        setError(response.data.responseMessage);
        return;
      }
      let userToken = response.data.responseData;
      localStorage.setItem("user-token", userToken);
      let decoded = jwtDecode(userToken);

      if (decoded.role === ROLE.ADMIN) {
        navigate("/adminDashboard");
      } else if (decoded.role === ROLE.INSTRUCTOR) {
        navigate("/instructorDashboard");
      } else if (decoded.role === ROLE.STUDENT) {
        navigate("/studentDashboard");
      } else {
        setError("Role not recognised");
      }
    } catch (err) {
      setError(err.message);
      console.log("Login error", err);
    }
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
      {error && <p className="error-text">{error}</p>}
      <button className="btn">Login </button>
    </form>
  );
}

export default Login;
