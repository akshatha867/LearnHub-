import axios from "axios";
import React, { useState } from "react";
import { base_url } from "../utils/constants";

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
    <div className="w-full max-w-xl rounded-xl border border-slate-200 bg-white p-6">
      {/* Heading */}
      <h2 className="text-xl font-semibold text-slate-900">Add instructor</h2>
      <p className="mt-1 text-sm text-slate-500">
        Create a login for a new instructor.
      </p>
      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      {success && (
        <p className="mt-4 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
          {success}
        </p>
      )}
      <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
        {/* Name */}
        <div>
          <label htmlFor="name" className="text-sm font-medium text-slate-900">
            Name
          </label>
          <input
            id="name"
            type="text"
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="text-sm font-medium text-slate-900">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Phone */}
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
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={phoneNo}
            onChange={(e) => setPhoneNo(e.target.value)}
          />
        </div>

        {/* Password */}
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
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 sm:col-span-2"
        >
          Add instructor
        </button>
      </form>
    </div>
  );
}

export default AddInstructor;
