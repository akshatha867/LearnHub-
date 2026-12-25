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
    <div className="mt-6 w-full rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-semibold text-slate-900">Users</h2>
      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

      {/* Scrolls sideways on phones */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          {/* Column headings */}
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="py-2 pr-4 font-medium">Name</th>
              <th className="py-2 pr-4 font-medium">Email</th>
              <th className="py-2 pr-4 font-medium">Role</th>
              <th className="py-2 pr-4 font-medium">Status</th>
              <th className="py-2 font-medium">Action</th>
            </tr>
          </thead>

          {/* One row for each user */}
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b border-slate-100">
                <td className="py-3 pr-4 text-slate-900">{user.name}</td>
                <td className="py-3 pr-4">{user.email}</td>
                <td className="py-3 pr-4">
                  {user.role === ROLE.INSTRUCTOR ? "Instructor" : "Student"}
                </td>
                <td className="py-3 pr-4">
                  {user.status === 1 ? "Active" : "Inactive"}
                </td>
                <td className="py-3">
                  <button
                    type="button"
                    onClick={() => {
                      handleStatus(user);
                    }}
                    className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1 text-blue-600 hover:bg-slate-50"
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
        <p className="mt-3 text-sm text-slate-500">No users yet.</p>
      )}
    </div>
  );
}

export default UsersList;
