import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { base_url } from "../utils/constants.js";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      let response = await axios.post(`${base_url}/api/auth/studentRegister`, {
        name: name,
        email: email,
        password: password,
        phoneNo: phoneNo,
      });

      let responseCode = response.data.responseCode;
      if (responseCode !== 200) {
        setError(response.data.responseMessage);
        return;
      }
      setSuccess("Registration successful!!Please log in..");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    // ===== Page: two columns on desktop, one column on phone =====
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* ===== LEFT: navy brand panel (hidden on phone) ===== */}
      <div className="hidden flex-col justify-between bg-slate-900 p-12 lg:flex">
        {/* ----- Logo ----- */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
            L
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            LearnHub
          </span>
        </div>

        {/* ----- Headline and points ----- */}
        <div>
          <h2 className="text-4xl font-bold leading-tight text-white">
            Learn new skills,
            <br />
            at your own pace.
          </h2>
          <p className="mt-4 max-w-md text-lg text-slate-300">
            Join LearnHub and learn from courses built by real instructors.
          </p>

          <ul className="mt-8 space-y-4 text-slate-200">
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                ✓
              </span>
              Video lessons you can watch anytime
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                ✓
              </span>
              Quizzes and assignments with feedback
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                ✓
              </span>
              Track your progress in every course
            </li>
          </ul>
        </div>

        {/* ----- Footer line ----- */}
        <p className="text-sm text-slate-400">
          © 2026 LearnHub. All rights reserved.
        </p>
      </div>

      {/* ===== RIGHT: form area ===== */}
      <div className="flex items-center justify-center bg-slate-50 px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          {/* ----- Logo (phone only, left panel is hidden there) ----- */}
          <div className="mb-8 flex items-center justify-center gap-3 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
              L
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              LearnHub
            </span>
          </div>

          {/* ----- Form card ----- */}
          <form
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            onSubmit={handleSubmit}
          >
            {/* Heading */}
            <h1 className="text-2xl font-bold text-slate-900">
              Create your account
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Sign up as a student and start learning today.
            </p>

            {/* ----- Name ----- */}
            <div className="mt-6">
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Full name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100"
              />
            </div>

            {/* ----- Email ----- */}
            <div className="mt-4">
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
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100"
              />
            </div>

            {/* ----- Phone number ----- */}
            <div className="mt-4">
              <label
                htmlFor="phoneNo"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Phone number
              </label>
              <input
                type="tel"
                id="phoneNo"
                name="phoneNo"
                placeholder="10-digit phone number"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100"
              />
              <p className="mt-1.5 text-xs text-slate-500">
                10 digits, starting with 7, 8 or 9.
              </p>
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
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white pl-3.5 pr-12 py-2.5 text-slate-900 placeholder-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100"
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
              <p className="mt-1.5 text-xs text-slate-500">
                Min 8 characters: a capital, a small letter, a number and a
                special character (# ? ! @ $ % ^ & * -).
              </p>
            </div>

            {/*---success message----*/}
            {success && (
              <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                {success}
              </p>
            )}

            {/* ----- Error message ----- */}
            {error && (
              <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            {/* ----- Submit button ----- */}
            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              Create account
            </button>

            {/* ----- Link to login ----- */}
            <p className="mt-5 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                Log in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
