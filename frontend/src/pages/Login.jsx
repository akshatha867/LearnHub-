import React, { useState } from "react";
import axios from "axios";
import { base_url, ROLE } from "../utils/constants.js";
import { jwtDecode } from "jwt-decode";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
    // ===== Page: two columns on desktop, one on phone =====
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* ===== LEFT: navy brand panel ===== */}
      <div className="hidden flex-col justify-between bg-slate-900 p-12 lg:flex">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
            L
          </span>
          <span className="text-xl font-bold tracking-tight text-white">
            LearnHub
          </span>
        </Link>
        <div>
          <h2 className="text-4xl font-bold leading-tight text-white">
            Welcome back.
          </h2>
          <p className="mt-4 max-w-md text-lg text-slate-300">
            Log in to continue from where you stopped.
          </p>
        </div>
        <p className="text-sm text-slate-400">
          © 2026 LearnHub. All rights reserved.
        </p>
      </div>

      {/* ===== RIGHT: form ===== */}
      <div className="flex items-center justify-center bg-slate-50 px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          {/* ----- Logo for phone ----- */}
          <Link
            to="/"
            className="mb-8 flex items-center justify-center gap-3 lg:hidden"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
              L
            </span>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              LearnHub
            </span>
          </Link>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <h1 className="text-2xl font-bold text-slate-900">Log in</h1>
            <p className="mt-1 text-sm text-slate-500">
              Enter your email and password.
            </p>

            {/* ----- Email ----- */}
            <div className="mt-6">
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100"
              />
            </div>

            {/* ----- Password ----- */}
            <div className="mt-4">
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 py-2.5 pl-3.5 pr-16 text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 px-3.5 text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            {/* ----- Error ----- */}
            {error && (
              <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Log in
            </button>

            <p className="mt-5 text-center text-sm text-slate-600">
              New student?{" "}
              <Link
                to="/register"
                className="font-semibold text-blue-600 hover:underline"
              >
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
