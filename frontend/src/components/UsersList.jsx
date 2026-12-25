import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";
import { base_url, ROLE } from "../utils/constants.js";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const getUsers = async () => {
    try {
      let token = localStorage.getItem("user-token");
      let response = await axios.get(`${base_url}/api/admin/usersList`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log(response.data);

      let responseCode = response.data.responseCode;
      if (responseCode === 200) {
        setUsers(response.data.responseData);
        return;
      }
    } catch (err) {
      console.log("users list", err);
      setError(err.message);
    }
  };
  useEffect(() => {
    getUsers();
  }, []);

  let handleStatus = async (user) => {
    try {
      setError("");
      let token = localStorage.getItem("user-token");
      let newStatus = user.status === 1 ? 2 : 1;
      let response = await axios.put(
        `${base_url}/api/admin/userStatus/${user._id}`,
        {
          status: newStatus,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.data.responseCode === 200) {
        getUsers();
      } else {
        setError(response.data.responseMessage);
      }
    } catch (err) {
      setError(err.message);
      console.log(err);
    }
  };

  return (
    // Card
    <div className="w-full rounded-xl border border-slate-200 bg-white">
      {/* Card heading */}
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">All users</h2>
          <p className="text-sm text-slate-500">Instructors and students</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
          {users.length} total
        </span>
      </div>

      {error && <p className="px-6 pt-4 text-sm text-red-700">{error}</p>}

      {/* Scrolls sideways on phones */}
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-6 py-3 font-medium">User</th>
              <th className="px-6 py-3 font-medium">Role</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-slate-50">
                {/* Initial, name and email */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold uppercase text-blue-700">
                      {user.name?.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{user.name}</p>
                      <p className="text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4 text-slate-600">
                  {user.role === ROLE.INSTRUCTOR ? "Instructor" : "Student"}
                </td>

                {/* Status badge */}
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      user.status === 1
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {user.status === 1 ? "Active" : "Inactive"}
                  </span>
                </td>

                <td className="px-6 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => handleStatus(user)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm font-medium ${
                      user.status === 1
                        ? "border-red-200 text-red-600 hover:bg-red-50"
                        : "border-green-200 text-green-700 hover:bg-green-50"
                    }`}
                  >
                    {user.status === 1 ? "Deactivate" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <p className="px-6 py-8 text-center text-sm text-slate-500">
          No users yet.
        </p>
      )}
    </div>
  );
}

export default UsersList;
