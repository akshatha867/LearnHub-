import axios from "axios";
import React, { useState } from "react";
import { base_url } from "../utils/constants";
const inputStyle =
  "mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600";

function AddInstructor() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      let token = localStorage.getItem("user-token");
      let response = await axios.post(
        `${base_url}/api/admin/addInstructor`,
        { name, email, password, phoneNo },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.data.responseCode !== 200) {
        setError(response.data.responseMessage);
        return;
      }

      setSuccess(response.data.responseMessage);
      setName("");
      setEmail("");
      setPassword("");
      setPhoneNo("");
    } catch (err) {
      setError(err.message);
      console.log(err);
    }
  };

  return (
    // Card
    <div className="w-full rounded-xl border border-slate-200 bg-white">
      {/* Card heading */}
      <div className="border-b border-slate-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Instructor details
        </h2>
        <p className="text-sm text-slate-500">
          Create a login for a new instructor.
        </p>
      </div>

      <form className="grid gap-5 p-6 sm:grid-cols-2" onSubmit={handleSubmit}>
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">
            {error}
          </p>
        )}
        {success && (
          <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 sm:col-span-2">
            {success}
          </p>
        )}

        <div>
          <label htmlFor="name" className="text-sm font-medium text-slate-900">
            Full name
          </label>
          <input
            id="name"
            type="text"
            placeholder="e.g. Priya Shetty"
            className={inputStyle}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-slate-900">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            className={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="phoneNo"
            className="text-sm font-medium text-slate-900"
          >
            Phone number
          </label>
          <input
            id="phoneNo"
            type="tel"
            placeholder="10-digit number"
            className={inputStyle}
            value={phoneNo}
            onChange={(e) => setPhoneNo(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="text-sm font-medium text-slate-900"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="At least 8 characters"
            className={inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p className="mt-1 text-xs text-slate-500">
            Use a capital, a small letter, a number and a symbol.
          </p>
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-5 sm:col-span-2">
          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 sm:w-auto"
          >
            Add instructor
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddInstructor;
